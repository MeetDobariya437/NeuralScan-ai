# 🧠 NeuralScan — Advanced AI-Powered Resume Analyzer

NeuralScan is a premium, next-generation AI Resume Analyzer that evaluates resume relevance against targeted professional roles. By leveraging **Agentic AI Workflow Design (LangGraph)** and **Retrieval-Augmented Generation (RAG)**, NeuralScan provides deep semantic matching, objective suitability scoring, explicit hiring recommendations, and actionable structural critiques.

The system features a gorgeous, fully interactive **Glassmorphic & Neon dashboard** built with React, Vite, Framer Motion, and Tailwind CSS.

---

## 🚀 Key Features

*   **Interactive Glassmorphic Interface**: High-fidelity modern UI featuring sleek animations, a real-time Neon Score Gauge, interactive lists of strengths/weaknesses, and responsive layouts.
*   **Intelligent PDF Processing**: Automated text extraction and contextual document chunking tailored for technical resumes.
*   **Vector Search & RAG**: Context-aware retrieval powered by Google's `gemini-embedding-001` embeddings and MongoDB vector simulation.
*   **LangGraph Agentic Orchestration**: Structured pipeline logic using state graphs (`retrieveNode` ➡️ `analyzeNode`) for robust data-flow control.
*   **Harsh & Fair Structured Evaluation**: Powered by ChatGroq's `llama-3.3-70b-versatile` model, delivering structured JSON outputs strictly validated via Zod schemas.
*   **Detailed Analytics Breakdowns**: Dynamic rating scores (0-100) for Frontend, Backend, and AI domain alignment, combined with rich reasoning and recommended roles.
*   **PDF Exporting**: Clean client-side PDF compilation using `html2pdf.js` for saving evaluation records locally.

---

## 🛠️ Architecture & Workflow

NeuralScan utilizes a modern modular pipeline where the frontend client coordinates with a stateful server-side RAG engine.

```mermaid
graph TD
    User([User]) -->|Upload PDF + Target Role| FE[React Frontend]
    FE -->|1. POST /upload| BE[Express Server]
    BE -->|2. Parse PDF| PDF[pdf-parse]
    PDF -->|Raw Text| Chunker[Chunker]
    Chunker -->|3. Text Chunks| Embed[Gemini Embeddings]
    Embed -->|4. Store Vectors| DB[(MongoDB)]
    
    FE -->|5. POST /analyze| BE
    BE -->|6. Execute Pipeline| Graph[LangGraph State Workflow]
    
    subgraph LangGraph Pipeline
        START[START] -->|Trigger| Retrieve[retrieveNode]
        Retrieve -->|7. Vector Query| DB
        Retrieve -->|8. Context Docs| Analyze[analyzeNode]
        Analyze -->|9. Structured Prompt| LLM[ChatGroq Llama 3.3 70B]
        LLM -->|10. Validated JSON| Analyze
        Analyze -->|11. Final State| END[END]
    end
    
    BE -->|12. JSON Response| FE
    FE -->|13. Render Dashboard| User
```

---

## 📂 Project Structure

```
neuralscan-public/
├── ai-resume-analyzer/        # Express Backend & LangGraph Agent
│   ├── src/
│   │   ├── api/
│   │   │   └── server.js      # Express API endpoints & middleware
│   │   ├── config/
│   │   │   ├── db.js          # MongoDB client connection logic
│   │   │   ├── env.js         # Environment config loader
│   │   │   ├── llm.js         # ChatGroq LLM wrapper
│   │   │   └── polyfills.js   # Contextual helper scripts
│   │   ├── graph/
│   │   │   ├── nodes/
│   │   │   │   ├── analyzeNode.js  # Runs structured Llama evaluation
│   │   │   │   └── retrieveNode.js # Fetches context from database
│   │   │   └── graph.js       # LangGraph definition & compiler
│   │   └── rag/
│   │       ├── chunker.js     # Parses resume into meaningful sections
│   │       ├── embed.js       # Connects to Gemini Embeddings
│   │       ├── ingest.js      # Manages PDF loading & vector storage
│   │       ├── pdfLoader.js   # Extracts raw text using pdf-parse
│   │       └── retrieve.js    # Cosine-similarity calculation module
│   ├── .env.example           # Backend configuration template
│   ├── package.json
│   └── vercel.json            # Deployment configurations
│
├── frontend/                  # React Client
│   ├── public/                # Dynamic branding, logos, & screenshots
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts      # Axios wrapper communicating with backend
│   │   ├── assets/            # Local static images
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   └── Navbar.tsx # Sleek, minimal global navigation
│   │   │   └── ui/
│   │   │       ├── FileUploader.tsx  # Interactive drag-and-drop uploader
│   │   │       ├── GlassCard.tsx     # Reusable glassmorphic UI container
│   │   │       ├── NeonButton.tsx    # Styled buttons with glow-effects
│   │   │       └── ScoreGauge.tsx    # DynamicSVG arc visualization
│   │   ├── lib/
│   │   │   └── utils.ts       # Layout utility functions
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx  # Analysis dashboard, gauge, metrics, and exporter
│   │   │   └── LandingPage.tsx# Elegant file submission interface
│   │   ├── App.css            # Stylesheets
│   │   ├── App.tsx            # Routes configuration
│   │   ├── index.css          # Tailwind CSS global entry
│   │   └── main.tsx
│   ├── .env.example           # Frontend config template
│   ├── package.json
│   ├── tailwind.config.js.bak # Original styles reference
│   ├── tsconfig.json
│   └── vite.config.ts
```

---

## ⚙️ Environment Configuration

NeuralScan requires API keys from Google Gemini and Groq, as well as a running MongoDB database.

### 1. Backend Configuration (`ai-resume-analyzer/.env`)
Create a `.env` file in the `ai-resume-analyzer` directory and set up the following keys (see `.env.example` for reference):

```env
# MongoDB Connection String (e.g. MongoDB Atlas cluster)
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/resume_ai?retryWrites=true&w=majority

# Groq API Key (for llama-3.3-70b-versatile structured output)
GROQ_API_KEY=gsk_your_groq_api_key_here

# Google API Key (for gemini-embedding-001 embeddings)
GOOGLE_API_KEY=your_google_api_key_here

# Server Port (Optional, defaults to 3001)
PORT=3001
```

### 2. Frontend Configuration (`frontend/src/api/client.ts`)
The API base URL is configured in `frontend/src/api/client.ts`. By default, it points to the production server. For local development, change the `API_BASE_URL` value to match your local backend port:

```typescript
const API_BASE_URL = 'http://localhost:3001';
```

---

## 🚀 Installation & Running Locally

Follow these instructions to spin up the application on your computer.

### Prerequisites
*   Node.js (v18 or higher recommended)
*   A MongoDB database (Atlas or local instance)
*   API keys for Groq and Google Gemini Developers Console

### Step 1: Run the Backend
1.  Navigate to the backend directory:
    ```bash
    cd ai-resume-analyzer
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure your environment variables in `.env` (using `.env.example` as a starting point).
4.  Start the Express server:
    ```bash
    npm start
    ```
    *The server will start listening at `http://localhost:3001`.*

### Step 2: Run the Frontend
1.  Open a new terminal window and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Update the `API_BASE_URL` inside `src/api/client.ts` to `http://localhost:3001`.
4.  Launch the Vite development server:
    ```bash
    npm run dev
    ```
    *The website will be available at `http://localhost:5173`.*

---

## 📊 Deployment

### Backend (Vercel Ready)
The backend is pre-configured to run as a serverless function on Vercel using the settings in `vercel.json`.
1.  Install Vercel CLI: `npm install -g vercel`
2.  Run `vercel` from the `ai-resume-analyzer` directory and link to your account.
3.  Add the backend environment variables (`MONGO_URI`, `GROQ_API_KEY`, `GOOGLE_API_KEY`) in your Vercel project settings dashboard.

### Frontend
The frontend can be built and deployed on Vercel, Netlify, or any static hosting platform.
1.  Build the distribution bundle:
    ```bash
    npm run build
    ```
2.  Deploy the generated `dist` folder to your provider. Make sure to update `API_BASE_URL` in `src/api/client.ts` to point to your live backend endpoint.
