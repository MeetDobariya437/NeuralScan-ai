import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

console.log("🧬 PDF Loader: Initializing with Stable v1.1.1 (Serverless Standard)");

export const loadPDF = async (filePath) => {
    const dataBuffer = fs.readFileSync(filePath);
    
    try {
        // pdf-parse 1.1.1 is a direct function call
        const data = await pdf(dataBuffer);

        if (!data || !data.text) {
            console.warn("⚠️ PDF parsing returned empty text");
            return "";
        }

        return data.text;
    } catch (err) {
        console.error("❌ PDF extraction failed:", err.message);
        throw new Error(`PDF Extraction Error: ${err.message}`);
    }
};
