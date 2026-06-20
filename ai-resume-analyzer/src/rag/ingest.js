import { chunkResume } from "./chunker.js";
import { loadPDF } from "./pdfLoader.js";
import { storeChunks } from "./vectorStore.js";

export const ingestresume = async (filePath) => {
    const text = await loadPDF(filePath);
    const chunks = chunkResume(text);
    console.log("Chunks created:", chunks.length);

    await storeChunks(chunks);
    console.log("Resume ingested successfully");

}