import { llm } from "../../config/llm.js";
import { z } from "zod";

const AnalysisSchema = z.object({
    frontend_score: z.number().describe("Score from 0-100"),
    backend_score: z.number().describe("Score from 0-100"),
    ai_score: z.number().describe("Score from 0-100"),
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    score_reasoning: z.object({
        frontend: z.string(),
        backend: z.string(),
        ai: z.string(),
    }),
    recommended_roles: z.array(z.string()),
    hire_recommendation: z.enum(["YES", "MAYBE", "NO"]),
});

// Bind structured output to the LLM
const structuredLlm = llm.withStructuredOutput(AnalysisSchema);

export const analyzeNode = async (state) => {
    // 1. Guard for insufficient context
    if (!state.context || state.context.trim().length < 50) {
        return {
            analysis: {
                frontend_score: 0,
                backend_score: 0,
                ai_score: 0,
                strengths: [],
                weaknesses: ["Insufficient resume evidence"],
                score_reasoning: {
                    frontend: "No evidence found",
                    backend: "No evidence found",
                    ai: "No evidence found",
                },
                recommended_roles: [],
                hire_recommendation: "NO",
            },
        };
    }
    try {
        // 2. Invoke LLM with automatic structured parsing
        const analysis = await structuredLlm.invoke(`
You are a senior technical recruiter. 

DIAGNOSTIC REQUIREMENT: 
In the "ai" reasoning field, you MUST start with the text: "CONTEXT_CHECK: [First 3 words of the resume]".

EVALUATION PROTOCOL:
1. ONLY use the provided Resume Context.
2. If a skill or experience is NOT explicitly mentioned, you MUST assume the candidate does NOT have it.
3. Scoring MUST be harsh but fair.

Resume Context:
${state.context}

Target Role:
${state.input}
`);

        return {
            analysis,
        };

    } catch (error) {
        console.error("Analysis node error:", error.message);
        
        // Fallback in case of absolute failure
        return {
            analysis: {
                frontend_score: 0,
                backend_score: 0,
                ai_score: 0,
                strengths: [],
                weaknesses: ["Error during analysis processing"],
                score_reasoning: {
                    frontend: "Analysis failed",
                    backend: "Analysis failed",
                    ai: "Analysis failed",
                },
                recommended_roles: [],
                hire_recommendation: "MAYBE",
            },
        };
    }
};

