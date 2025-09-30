import { z } from "zod";
import OpenAI from "openai";

export const config = {
  type: "event",
  name: "processTranscript",
  description: "Processes a YouTube transcript and generates tweets",
  subscribes: ["transcript.fetched"],
  emits: ["tweets.generated"],
  input: z.object({ body: z.string() }),
  flows: ["content-pipeline"],
};

export const handler = async ({ body }, { emit, logger, state, traceId }) => {
  logger.info("🎯 Processing transcript, length:", body.length, "characters");
  console.log(
    "🎯 TRANSCRIPT RECEIVED:",
    body.substring(0, 300) + (body.length > 300 ? "..." : "")
  );

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
You are a viral content strategist for developer communities on social media platforms.

Your job is to:
1. Extract key themes, hooks, and keywords from the YouTube transcript below
2. Use them to craft 2 engaging social media posts that developers will engage with
3. Use formats like:
   - "classic": Hook + Insight + Callback
   - "listicle": Numbered or emoji-style list
   - "quote": Standalone punchy insight

Output a JSON array like:
[
  {
    "type": "classic" | "listicle" | "quote",
    "tweet": "actual post (≤300 chars)",
    "reason": "why this post would be engaging"
  },
  ...
]

Audience: Developers, engineers, tech influencers. Optimize for shareability, clarity, and specificity. Don't copy paste the transcript. Distill and remix.

Only return the JSON. Here's the transcript:

\`\`\`
${body}
\`\`\`
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 2000,
      temperature: 0.7,
    });

    const raw = response.choices[0]?.message?.content?.trim() || "[]";

    logger.info("� AI Response received, length:", raw.length, "characters");
    console.log("🤖 AI GENERATED TWEETS:", raw);

    // Parse and validate the JSON
    let tweets;
    try {
      tweets = JSON.parse(raw);
      logger.info("✅ Successfully parsed", tweets.length, "tweets");
    } catch (parseError) {
      logger.error(
        "❌ Failed to parse AI response as JSON:",
        parseError.message
      );
      tweets = [];
    }

    await state.set(traceId, "tweets", JSON.stringify(tweets));

    // Register this trace as having tweets ready for posting
    const globalTraceId = "global_tweet_registry";
    const existingRegistry =
      (await state.get(globalTraceId, "pending_traces")) || "[]";
    const registry = JSON.parse(existingRegistry);
    if (!registry.includes(traceId)) {
      registry.push(traceId);
      await state.set(
        globalTraceId,
        "pending_traces",
        JSON.stringify(registry)
      );
    }

    return {
      status: 200,
      body: { message: "Tweets generated from transcript." },
    };
  } catch (error) {
    logger.error("❌ Failed to generate tweets:", error.message);
    return {
      status: 500,
      body: { message: "LLM failed to generate tweets." },
    };
  }
};
