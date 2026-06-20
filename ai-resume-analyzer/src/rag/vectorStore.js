import { getDB } from "../config/db.js";
import { embedText } from "./embed.js";


export const storeChunks = async (chunks) => {
    if (!chunks || chunks.length === 0) {
        console.log("⚠️ No chunks to store");
        return;
    }

    const db = await getDB();
    const collection = db.collection("documents");
    
    // GUARANTEED ISOLATION: Clear everything before storing the new resume
    console.log("🧹 Wiping old resume data from vector store...");
    await collection.deleteMany({});
    
    const docs = await Promise.all(chunks.map(async (text) => {
        const vector = await embedText(text);
        return {
            text,
            vector,
            source: "resume",
            timestamp: new Date()
        }
    }))
    
    await collection.insertMany(docs);
    console.log(`✅ Successfully stored ${docs.length} new chunks`);
};