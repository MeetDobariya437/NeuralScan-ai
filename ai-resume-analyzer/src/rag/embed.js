import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001",
    apiKey: (process.env.GOOGLE_API_KEY || "").trim(),
});

export const embedText = async (text) => {
    return await embeddings.embedQuery(text);
};