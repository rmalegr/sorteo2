"use server";

import { customizeConfetti as customizeConfettiFlow } from '@/ai/flows/customize-confetti';
import type { CustomizeConfettiInput as FlowInput } from '@/ai/flows/customize-confetti';
import { z } from 'zod';

const CustomizeConfettiInputSchema = z.object({
  theme: z.string().min(3, "Theme must be at least 3 characters long."),
});

export type CustomizeConfettiInput = z.infer<typeof CustomizeConfettiInputSchema>;

export async function getConfettiConfig(input: CustomizeConfettiInput) {
    const validatedInput = CustomizeConfettiInputSchema.parse(input);
    const flowInput: FlowInput = { theme: validatedInput.theme };
    
    // The AI flow returns a promise, which we await here.
    const result = await customizeConfettiFlow(flowInput);
    
    // The result is already an object, no need to call .output
    return result;
}
