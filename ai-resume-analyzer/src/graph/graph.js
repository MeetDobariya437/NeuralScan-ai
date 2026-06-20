import { START, END, StateGraph, Annotation } from "@langchain/langgraph";
import { retrieveNode } from "./nodes/retrieveNode.js";
import { analyzeNode } from "./nodes/analyzeNode.js";

// Modern State Annotation
const StateAnnotation = Annotation.Root({
    input: Annotation(),
    context: Annotation(),
    analysis: Annotation(),
});

export const buildResumeGraph = () => {
    const graph = new StateGraph(StateAnnotation);

    graph.addNode("retrieve", retrieveNode);
    graph.addNode("analyze", analyzeNode);

    graph.addEdge(START, "retrieve");
    graph.addEdge("retrieve", "analyze");
    graph.addEdge("analyze", END);

    return graph.compile();
};
