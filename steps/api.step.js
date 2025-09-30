import { z } from "zod";
import { YoutubeTranscript } from "youtube-transcript-plus";
import "dotenv/config";

export const config = {
  type: "api",
  name: "fetch youtube transcript",
  emits: ["transcript.fetched"],
  flows: ["content-pipeline"],
  path: "/get-transcript/:videoId",
  method: "GET",
  description: "Returns the transcript for a given YouTube video ID",
  responseSchema: {
    200: z.object({
      message: z.string(),
    }),
  },
};

export const handler = async (req, { emit, logger, state, traceId }) => {
  logger.info("Get transcript endpoint was called");

  const { videoId } = req.pathParams;

  try {
    logger.info("🎥 Fetching transcript for video ID:", videoId);
    const transcript = await YoutubeTranscript.fetchTranscript(videoId);

    if (!transcript || transcript.length === 0) {
      throw new Error("No transcript available for this video");
    }

    const transcriptText = transcript.map((item) => item.text).join(" ");

    logger.info(
      "📝 Fetched transcript length:",
      transcriptText.length,
      "characters"
    );
    console.log(
      "📝 TRANSCRIPT CONTENT:",
      transcriptText.substring(0, 500) +
        (transcriptText.length > 500 ? "..." : "")
    );

    logger.info("Transcript fetched, proceeding with emit");

    await emit({
      topic: "transcript.fetched",
      data: {
        body: transcriptText,
      },
    });

    return {
      status: 200,
      body: { message: "Transcript fetched and processing started." },
    };
  } catch (error) {
    logger.error("Failed to fetch transcript:", error.message);
    return {
      status: 500,
      body: { message: "Failed to fetch transcript." },
    };
  }
};
