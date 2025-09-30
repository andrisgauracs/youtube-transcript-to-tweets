# 🚀 YouTube Transcript to Bluesky Automation

## 🎯 What This Project Does

1. **🎥 Fetches** YouTube video transcripts automatically
2. **🧠 Analyzes** content with GPT-4 for viral potential
3. **✨ Generates** multiple engaging post variations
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

## 🏗️ Architecture Overview

Built with **4 composable Motia Steps**:

- 🌐 **API Step** (`api.step.js`): Transcript fetching endpoint
- ⚡ **Event Step** (`event.step.js`): AI processing trigger with OpenAI integration
- 📤 **Retrieval API** (`retrieve-tweets-api.step.js`): Content access endpoint
- ⏰ **Cron Step** (`post-tweets-cron.step.js`): Automated posting to Bluesky every 5 minutes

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
git clone https://github.com/andrisgauracs/youtube-transcript-to-tweets.git
cd youtube-transcript-to-tweets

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

Fetches the transcript for a specified YouTube video and triggers AI processing to generate posts.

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
- Triggers AI processing pipeline to generate posts

**Example:**

```bash
curl -X GET http://localhost:3000/get-transcript/dQw4w9WgXcQ
```

### 2. Retrieve Generated Posts

**Endpoint:** `GET /retrieve-tweets/:traceId`

Fetches AI-generated posts for a specific processing trace.

**Parameters:**

- `traceId` (path): Unique identifier for the processing pipeline

**Response:**

```json
{
  "message": "Posts retrieved successfully"
}
```

**Example:**

```bash
curl -X GET http://localhost:3000/retrieve-tweets/abc123-def456-ghi789
```

## ⏰ Automated Post Publishing

The application includes a **cron job that runs every 5 minutes** to automatically post generated content to your connected Bluesky account.

### How It Works

- **Scheduled Execution**: Runs automatically every 5 minutes using cron scheduling
- **Global Registry**: Maintains a registry of traces with pending posts to publish
- **Duplicate Prevention**: Each post is published only once, tracked by unique post IDs
- **State Management**: Maintains a record of posted content to prevent republishing
- **Rate Limiting**: Includes delays between posts to respect Bluesky's API limits

### Setup Requirements

1. **Bluesky Account**: Ensure you have a Bluesky account with posting permissions
2. **Keep App Running**: The cron job runs as part of your Motia application

### Safety Features

- ✅ **No Duplicate Posts**: Each post ID is tracked and never published twice
- ✅ **Error Handling**: Failed posts are logged but don't stop the process
- ✅ **Rate Limiting**: Built-in delays prevent hitting Twitter API limits
- ✅ **Registry Management**: Automatically cleans up completed traces
- ✅ **Retry Logic**: Failed posts remain in queue for retry on next cron run

## 📊 Observability & Monitoring

### Built-in Tracing

Every user has their posts bound with a unique `traceId` that follows data through the entire pipeline.

### State Management

Application state is automatically managed across Steps:

````javascript
### State Management

Application state is automatically managed across Steps:

```javascript
// Persistent state across the pipeline
await state.set(traceId, 'posts', generatedPosts);
````

// Retrieve state in any Step
const posts = await state.get(traceId, 'posts');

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
