import { z } from "zod";

export const StateSchema = z.object({
    input: z.string(),

    context: z.string().optional(),

    analysis: z.any().optional(),
});