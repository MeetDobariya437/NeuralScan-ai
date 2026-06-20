import "../config/polyfills.js";
import "../config/env.js";
console.log("🔥 NeuralScan Server V3 [VERCEL READY] starting...");
import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import { connectDB } from "../config/db.js";
import { ingestresume } from "../rag/ingest.js";
import { buildResumeGraph } from "../graph/graph.js";

const app = express();

// Standard CORS implementation
app.use(cors());
app.use(express.json());

// Use /tmp for serverless environments (Vercel)
const upload = multer({ dest: "/tmp" });

app.get("/", (req, res) => {
    res.json({ status: "NeuralScan AI Backend is active" });
});

app.post("/upload", upload.single("resume"), async (req, res) => {
    console.log("-----------------------------------------");
    console.log("[TRAFFIC] /upload route hit!");
    try {
        if (!req.file) {
            console.log("❌ No file in request");
            return res.status(400).json({ error: "No resume file uploaded" });
        }

        console.log("📥 Received file:", req.file.originalname);
        const filePath = req.file.path;
        console.log("⚙️ Starting ingestion...");
        await ingestresume(filePath);
        console.log("✅ Ingestion complete");

        // Cleanup
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        res.json({ message: "Resume uploaded and ingested successfully" });
    } catch (error) {
        console.error("💥 Ingestion Error Details:", error);
        res.status(500).json({ 
            error: "Failed to upload and ingest resume", 
            details: error.message,
            stack: process.env.NODE_ENV === "development" ? error.stack : undefined
        });
    }
});

app.post("/analyze", async (req, res) => {
    console.log("-----------------------------------------");
    console.log("[TRAFFIC] /analyze route hit!");
    try {
        const { input } = req.body;
        if (!input) {
            console.log("❌ No input query");
            return res.status(400).json({ error: "Input query is required" });
        }
        const graph = buildResumeGraph();
        const result = await graph.invoke({ input });

        res.json({
            ...result.analysis,
            resume_preview: result.context
        });
    } catch (error) {
        console.error("💥 Analysis Error Details:", error);
        res.status(500).json({ 
            error: "Failed to analyze resume", 
            details: error.message,
            stack: process.env.NODE_ENV === "development" ? error.stack : undefined
        });
    }
});

const PORT = process.env.PORT || 3001;

// Only listen if not running in a serverless environment
if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`🔥 NeuralScan Server V3 active on http://localhost:${PORT}`);
    });
}

connectDB()
    .then(() => console.log("✅ Database connection established"))
    .catch(err => {
        console.error("❌ MongoDB Connection Error:", err);
    });

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("💥 Unexpected Error:", err);
    res.status(500).json({ 
        error: "Internal Server Error", 
        message: err.message 
    });
});

export default app;

