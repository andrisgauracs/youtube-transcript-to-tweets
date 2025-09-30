# 🚀 YouTube Transcript to Bluesky Automation

## 🎯 What This Project Does

4. **🐦 Automatically posts** content to Bluesky every 5 minutes
5. **📊 Provides** APIs to retrieve and manage generated content
   _YouTube Transcript to Bluesky Automation_ is an AI-powered content repurposing system that transforms educational and informative YouTube videos into engaging Bluesky posts. Perfect for content creators, educators, and businesses looking to maximize their video content reach.

### The Complete Workflow:

1. **🎥 Video Selection**: Provide any YouTube video URL or ID
2. **📝 Automatic Transcription**: Fetches the video's transcript (if available)
3. **🧠 AI Analysis**: GPT-4 analyzes the transcript for key insights and viral potential
4. **✨ Post Generation**: Creates multiple post variations optimized for engagement:
   - Classic hook + insight + call-to-action format
   - Numbered lists for educational content
   - Punchy quotes for maximum shareability
5. **⏰ Automated Posting**: Posts content to your Bluesky account every 5 minutes
6. **🔄 Duplicate Prevention**: Ensures each post is published only once
7. **📊 Content Management**: APIs to retrieve and monitor generated content

### Perfect For:

- **Content Creators**: Repurpose YouTube videos into Bluesky posts
- **Educators**: Share key insights from educational videos
- **Businesses**: Amplify thought leadership content
- **Podcasters**: Cross-promote video content on social media
- **Anyone with valuable YouTube content** to share on Bluesky

<p align="center">
  <strong>🔥 AI-Powered Content Repurposing: Transform YouTube Videos into Viral Tweets 🔥</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/motia">
    <img src="https://img.shields.io/npm/v/motia?style=flat&logo=npm&logoColor=white&color=CB3837&labelColor=000000" alt="npm version">
  </a>
  <a href="https://github.com/MotiaDev/motia">
    <img src="https://img.shields.io/github/stars/MotiaDev/motia?style=flat&logo=github&logoColor=white&color=yellow&labelColor=000000" alt="GitHub stars">
  </a>
  <a href="https://twitter.com/motiadev" target="_blank">
    <img src="https://img.shields.io/badge/Follow-@motiadev-1DA1F2?style=flat&logo=twitter&logoColor=white&labelColor=000000" alt="Twitter Follow">
  </a>
  <a href="https://discord.gg/EnfDRFYW" target="_blank">
    <img src="https://img.shields.io/discord/1322278831184281721?style=flat&logo=discord&logoColor=white&color=5865F2&label=Discord&labelColor=000000" alt="Discord">
  </a>
</p>

> **Automatically transform any YouTube video transcript into engaging Bluesky posts using AI.** This intelligent content repurposing tool fetches video transcripts, analyzes them with GPT-4, generates viral post variations, and posts them automatically to your Bluesky account every 5 minutes.

## 🎯 What It Does

This Motia application demonstrates the power of AI-native backend development by creating a seamless content amplification workflow:

1. **📡 Fetches** the transcript of a specified YouTube video
2. **🧠 Analyzes** content using GPT-4 for virality
3. **✨ Generates** multiple tweet variations optimized for engagement
4. **� Automatically posts** tweets to Twitter every 5 minutes
5. **�📊 Provides** APIs to retrieve and manage generated content

## 🏗️ Architecture Overview

![Architecture Overview](./assets/architecture.gif)

Built with **5 composable Motia Steps**:

- 🌐 **API Step**: Transcript fetching endpoint
- ⚡ **Event Step**: AI processing trigger
- 🤖 **AI Service**: OpenAI integration
- 📤 **Retrieval API**: Content access endpoint
- ⏰ **Cron Step**: Automated tweet posting every 5 minutes

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Motia CLI (`npm install -g motia-cli`)
- OpenAI API key
- Bluesky account (handle and password)

### Bluesky Setup

1. Create a Bluesky account at [bsky.app](https://bsky.app) if you don't have one
2. Note your handle (username) and password - you'll need these for the app
3. **Important**: Use an app password if you have 2FA enabled on your account### Installation

```bash
# Clone the repository
git clone https://github.com/motiadev/blog-to-tweet
cd blog-to-tweet

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file with the following variables:

```bash
# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here

# Bluesky Configuration
BLUESKY_HANDLE=your-bluesky-handle-here
BLUESKY_PASSWORD=your-bluesky-password-here

# Application Settings
NODE_ENV=development
```

````

### Development

```bash
# Start development server
npx motia dev

# Your application will be running at http://localhost:3000
````

### Production Deployment

```bash
# Deploy to production
motia cloud deploy --environment production --version-name 1.2.3 --api-key your-api-key-here
```

## 📡 API Endpoints

### 1. Fetch Transcript

**Endpoint:** `GET /get-transcript/:videoId`

Fetches the transcript for a specified YouTube video and triggers AI processing to generate tweets.

**Parameters:**

- `videoId` (path): YouTube video ID (e.g., dQw4w9WgXcQ)

**Response:**

```json
{
  "message": "Transcript fetched and processing started."
}
```

**Behavior:**

- Fetches the transcript for the specified YouTube video ID
- Triggers AI processing pipeline to generate tweets

**Example:**

```bash
curl -X GET http://localhost:3000/get-transcript/dQw4w9WgXcQ
```

### 2. Retrieve Generated Tweets

**Endpoint:** `GET /retrieve-tweets/:traceId`

Fetches AI-generated tweets for a specific processing trace.

**Parameters:**

- `traceId` (path): Unique identifier for the processing pipeline

**Response:**

```json
{
  "message": [
    {
      "type": "classic",
      "tweet": "🚀 Just discovered why 73% of developers are switching to event-driven architectures. The reason will surprise you... 🧵",
      "reason": "Uses curiosity gap and statistics to create engagement, perfect for tech Twitter"
    },
    {
      "type": "listicle",
      "tweet": "3 signs your backend is ready for the AI revolution:\n\n✅ Event-driven design\n✅ Composable architecture  \n✅ Built-in observability\n\nMost teams have 0/3 👀",
      "reason": "List format with checkmarks is highly shareable, creates FOMO"
    },
    {
      "type": "quote",
      "tweet": "\"The best backend frameworks don't just handle complexity—they make it disappear.\"",
      "reason": "Quotable insight that developers will want to retweet and save"
    }
  ]
}
```

**Example:**

```bash
curl -X GET http://localhost:3000/retrieve-tweets/abc123-def456-ghi789
```

## ⏰ Automated Tweet Posting

The application includes a **cron job that runs every 5 minutes** to automatically post generated tweets to your connected Twitter account.

### How It Works

- **Scheduled Execution**: Runs automatically every 5 minutes using cron scheduling
- **Global Registry**: Maintains a registry of traces with pending tweets to post
- **Duplicate Prevention**: Each tweet is posted only once, tracked by unique tweet IDs
- **State Management**: Maintains a record of posted tweets to prevent reposting
- **Rate Limiting**: Includes delays between tweets to respect Twitter's API limits

### Setup Requirements

1. **Twitter API v2 Credentials**: Configure your Twitter app credentials in `.env`
2. **Write Permissions**: Ensure your Twitter app has tweet posting permissions
3. **Keep App Running**: The cron job runs as part of your Motia application

### Safety Features

- ✅ **No Duplicate Tweets**: Each tweet ID is tracked and never posted twice
- ✅ **Error Handling**: Failed posts are logged but don't stop the process
- ✅ **Rate Limiting**: Built-in delays prevent hitting Twitter API limits
- ✅ **Registry Management**: Automatically cleans up completed traces
- ✅ **Retry Logic**: Failed tweets remain in queue for retry on next cron run

### Troubleshooting Twitter API Errors

**403 Forbidden Error:**

- Check that your Twitter app has "Read and Write" permissions
- Verify all API credentials are correct in `.env`
- Ensure your Twitter developer account is approved for API v2

**401 Unauthorized Error:**

- Double-check your API keys and access tokens
- Make sure tokens are for the correct Twitter app

**429 Rate Limited Error:**

- The app automatically handles rate limits with delays
- If persistent, check Twitter's rate limit documentation

**Failed tweets will automatically retry** on the next 5-minute cron cycle.

## 🧠 AI Processing Pipeline

### Content Analysis

The AI processing step uses a sophisticated prompt that:

- **Extracts** key themes and technical concepts
- **Identifies** viral hooks and engagement patterns
- **Generates** multiple tweet formats:
  - **Classic**: Hook + Insight + Callback
  - **Listicle**: Numbered or emoji-based lists
  - **Quote**: Standalone punchy insights

### Tweet Generation Strategy

```javascript
// Example of AI prompt engineering for viral content
const prompt = `
You are a viral content strategist for developer communities on X.

Transform this YouTube transcript into 3-5 viral tweets that:
1. Use proven engagement patterns (curiosity gaps, lists, quotes)
2. Include specific technical details that establish credibility  
3. Appeal to developers, engineers, and tech influencers
4. Stay within 280 characters while maximizing shareability

Output format: JSON array with type, tweet, and viral reasoning...
`;
```

## 📊 Observability & Monitoring

### Built-in Tracing

Every user has their tweets bound with a unique `traceId` that follows data through the entire pipeline.

### State Management

Application state is automatically managed across Steps:

````javascript
### State Management

Application state is automatically managed across Steps:

```javascript
// Persistent state across the pipeline
await state.set(traceId, 'tweets', generatedTweets);
````

// Retrieve state in any Step
const tweets = await state.get(traceId, 'tweets');

````

## 🔧 Configuration

### Step Configuration Examples

#### API Step Configuration
```javascript
exports.config = {
  type: 'api',
  name: 'fetch youtube transcript',
  emits: ['transcript.fetched'],
  flows: ['content-pipeline'],
  path: '/get-transcript/:videoId',
  method: 'GET',
  responseSchema: {
    200: z.object({
      message: z.string(),
    }),
  },
}
````

#### Event Step Configuration

```javascript
const config = {
  type: "event",
  name: "processTranscript",
  subscribes: ["transcript.fetched"],
  emits: [],
  input: z.object({ body: z.string() }),
  flows: ["content-pipeline"],
};
```

## 🔒 Security Considerations

### API Key Management

- Store API keys in environment variables only
- Use different keys for development/production
- Rotate keys regularly using your provider's dashboard

### State Security

- State data encrypted at rest
- Trace IDs are unique for isolation

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow the existing code style
- Add tests for new functionality
- Update documentation for API changes
- Ensure all Steps have proper configuration

## 📚 Learn More

### Motia Framework

- [📖 Documentation](https://motia.dev/docs)
- [🎯 Examples Repository](https://github.com/MotiaDev/motia-examples)
- [💬 Community Discord](https://discord.gg/feRUQnbM)

## 🙏 Acknowledgments

- **Motia Team** - For building the framework that makes this possible
- **OpenAI** - For providing the AI capabilities that power content generation
- **YouTube** - For providing transcripts that enable content repurposing

---

**⭐ If this project helped you, please consider starring the repository!**

Built with ❤️ using [Motia](https://motia.dev)
