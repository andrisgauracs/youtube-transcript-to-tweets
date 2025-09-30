import { AtpAgent } from "@atproto/api";
import "dotenv/config";

export const config = {
  type: "cron",
  name: "post-tweets-cron",
  description: "Posts generated tweets to Bluesky every 5 minutes",
  cron: "*/1 * * * *", // Every 5 minutes
  emits: [],
  flows: ["content-pipeline"],
};

export const handler = async ({ logger, state }) => {
  logger.info("🕐 Cron job triggered - checking for tweets to post");

  try {
    // Get the global registry of traces with pending tweets
    const globalTraceId = "global_tweet_registry";
    const registryData = await state.get(globalTraceId, "pending_traces");

    if (!registryData) {
      logger.info("No pending tweets found, skipping");
      return { status: 200, body: { message: "No pending tweets" } };
    }

    const pendingTraces = JSON.parse(registryData);
    if (!Array.isArray(pendingTraces) || pendingTraces.length === 0) {
      logger.info("No pending traces found, skipping");
      return { status: 200, body: { message: "No pending traces" } };
    }

    // Validate Bluesky credentials
    if (!process.env.BLUESKY_HANDLE || !process.env.BLUESKY_PASSWORD) {
      logger.error(
        "❌ Bluesky credentials not configured. Please set BLUESKY_HANDLE and BLUESKY_PASSWORD in .env"
      );
      return {
        status: 500,
        body: { message: "Bluesky credentials not configured" },
      };
    }

    // Initialize Bluesky agent
    const agent = new AtpAgent({
      service: "https://bsky.social",
    });

    // Login to Bluesky
    try {
      await agent.login({
        identifier: process.env.BLUESKY_HANDLE,
        password: process.env.BLUESKY_PASSWORD,
      });
      logger.info("✅ Bluesky login successful");
    } catch (loginError) {
      logger.error("❌ Bluesky login failed:", loginError.message);
      return {
        status: 500,
        body: { message: "Bluesky login failed" },
      };
    }

    let tweetsPosted = 0;
    const processedTraces = [];
    const failedTraces = [];

    // Process each pending trace
    for (const traceId of pendingTraces) {
      try {
        logger.info(`Processing tweets for trace: ${traceId}`);

        // Get tweets for this trace
        const tweetsData = await state.get(traceId, "tweets");
        if (!tweetsData) {
          logger.warn(
            `No tweets found for trace ${traceId}, removing from registry`
          );
          processedTraces.push(traceId);
          continue;
        }

        const tweets = JSON.parse(tweetsData);
        if (!Array.isArray(tweets)) {
          logger.error(`Invalid tweets data for trace ${traceId}`);
          processedTraces.push(traceId);
          continue;
        }

        // Get list of already posted tweet IDs for this trace
        const postedTweets =
          (await state.get(traceId, "posted_tweets")) || "[]";
        const postedTweetIds = JSON.parse(postedTweets);

        let traceTweetsPosted = 0;
        let traceFailed = false;

        // Post new tweets
        for (let i = 0; i < tweets.length; i++) {
          const tweet = tweets[i];
          const tweetId = `${traceId}_${i}`;

          // Skip if already posted
          if (postedTweetIds.includes(tweetId)) {
            logger.info(`Tweet ${tweetId} already posted, skipping`);
            continue;
          }

          try {
            // Post to Bluesky
            logger.info(
              `📤 Posting to Bluesky: ${tweet.tweet.substring(0, 50)}...`
            );
            const postRecord = await agent.post({
              text: tweet.tweet,
              createdAt: new Date().toISOString(),
            });

            // Mark as posted
            postedTweetIds.push(tweetId);
            await state.set(
              traceId,
              "posted_tweets",
              JSON.stringify(postedTweetIds)
            );

            tweetsPosted++;
            traceTweetsPosted++;
            logger.info(`✅ Post created successfully: ${postRecord.uri}`);
          } catch (postError) {
            // Handle Bluesky API specific errors
            logger.error(`❌ Failed to post ${tweetId}:`, postError.message);

            // Check for specific Bluesky API errors
            if (postError.message.includes("InvalidToken")) {
              logger.error(
                "� Bluesky authentication failed - check credentials"
              );
            } else if (postError.message.includes("RateLimit")) {
              logger.error("⏱️ Bluesky rate limit exceeded");
            }

            traceFailed = true;
            break; // Stop posting more posts from this trace if one fails
          }

          // Add a small delay between tweets to avoid rate limits
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }

        // Only mark as processed if all tweets were posted successfully
        if (!traceFailed && traceTweetsPosted > 0) {
          logger.info(`All tweets posted for trace ${traceId}`);
          processedTraces.push(traceId);
        } else if (traceFailed) {
          logger.warn(
            `Some tweets failed for trace ${traceId}, keeping in registry for retry`
          );
          // Don't add to processedTraces, so it stays in registry
        } else {
          // No new tweets to post, remove from registry
          logger.info(`All tweets already posted for trace ${traceId}`);
          processedTraces.push(traceId);
        }
      } catch (traceError) {
        logger.error(`Error processing trace ${traceId}:`, traceError.message);
        // Keep failed traces in registry for retry
        failedTraces.push(traceId);
      }
    }

    // Update the registry by removing only successfully processed traces
    // Failed traces automatically remain in the registry for retry
    const updatedRegistry = pendingTraces.filter(
      (id) => !processedTraces.includes(id)
    );

    if (updatedRegistry.length === 0) {
      // Clear the registry if empty
      await state.clear(globalTraceId, "pending_traces");
      logger.info("Registry cleared - no pending traces remaining");
    } else {
      await state.set(
        globalTraceId,
        "pending_traces",
        JSON.stringify(updatedRegistry)
      );
      logger.info(
        `Registry updated - ${updatedRegistry.length} traces still pending (failed traces will retry)`
      );
    }

    logger.info(
      `🎉 Cron job completed - posted ${tweetsPosted} posts to Bluesky`
    );
    return {
      status: 200,
      body: { message: `Posted ${tweetsPosted} posts to Bluesky` },
    };
  } catch (error) {
    logger.error("❌ Cron job failed:", error.message);
    return {
      status: 500,
      body: { message: "Failed to post tweets" },
    };
  }
};
