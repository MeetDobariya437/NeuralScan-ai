export const chunkResume = (text) => {
    return text
        .split(/\n(?=[A-Z\s]{3,})/g)
        .map(chunk => chunk.trim())
        .filter(chunk => chunk.length > 30);
};