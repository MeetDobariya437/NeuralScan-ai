import { getDB } from "../config/db.js";
import { embedText } from "./embed.js";

const cosineSimilarity = (a, b) => {
    const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);

    const magA = Math.sqrt(
        a.reduce((sum, val) => sum + val * val, 0)
    );

    const magB = Math.sqrt(
        b.reduce((sum, val) => sum + val * val, 0)
    );

    return dot / (magA * magB);
};

export const retrieveResumeContext = async (query) => {
    const db = await getDB();
    const collection = db.collection("documents");

    const queryVector = await embedText(query);

    const docs = await collection.find().toArray();

    if (docs.length === 0) {
        console.log("⚠️ WARNING: Vector store is EMPTY. No context found.");
        return [];
    }

    const scoredDocs = docs.map(doc => ({
        ...doc,
        score: cosineSimilarity(queryVector, doc.vector),
    }));

    scoredDocs.sort((a, b) => b.score - a.score);

    const topDocs = scoredDocs.slice(0, 3);

    console.log(
        "🎯 Context Match results:",
        topDocs.map(doc => ({
            score: doc.score.toFixed(3),
            content: doc.text.substring(0, 100) + "..."
        }))
    );

    return topDocs;
};