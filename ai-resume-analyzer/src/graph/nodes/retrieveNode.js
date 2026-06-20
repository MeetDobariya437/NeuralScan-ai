import { retrieveResumeContext } from "../../rag/retrieve.js";

export const retrieveNode = async (state) => {
    const docs = await retrieveResumeContext(state.input);

    const context = docs
        .map((doc, i) => `(${i + 1}) ${doc.text}`)
        .join("\n\n");

    return {
        context,
    };
};