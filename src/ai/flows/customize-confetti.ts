'use server';

/**
 * @fileOverview A confetti customization AI agent.
 *
 * - customizeConfetti - A function that handles the confetti customization process.
 * - CustomizeConfettiInput - The input type for the customizeConfetti function.
 * - CustomizeConfettiOutput - The return type for the customizeConfetti function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeConfettiInputSchema = z.object({
  theme: z
    .string()
    .describe(
      'The theme or event for which to customize the confetti (e.g., birthday, holiday, company logo).'
    ),
});
export type CustomizeConfettiInput = z.infer<typeof CustomizeConfettiInputSchema>;

const CustomizeConfettiOutputSchema = z.object({
  confettiConfiguration: z
    .string()
    .describe(
      'A JSON string representing the configuration for the confetti animation, tailored to the specified theme.  Include parameters such as colors, shapes, and animation styles appropriate for the theme.'
    ),
});
export type CustomizeConfettiOutput = z.infer<typeof CustomizeConfettiOutputSchema>;

export async function customizeConfetti(input: CustomizeConfettiInput): Promise<CustomizeConfettiOutput> {
  return customizeConfettiFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeConfettiPrompt',
  input: {schema: CustomizeConfettiInputSchema},
  output: {schema: CustomizeConfettiOutputSchema},
  prompt: `You are an expert at designing confetti animations for various events.

You will use the theme provided to generate a JSON configuration for a confetti animation that is appropriate for the theme.

Theme: {{{theme}}}

Consider the following parameters when generating the configuration:
- colors: An array of hex color codes to use for the confetti.
- shapes: An array of strings representing the shapes of the confetti (e.g., circle, star, square).
- animationStyles: An array of strings representing the animation styles to use for the confetti (e.g., fade, slide, fall).
- density: A number representing the density of the confetti.
- duration: A number representing the duration of the confetti animation in seconds.

Ensure that the JSON configuration is valid and can be directly used by a confetti animation library.

Example configuration for a birthday theme:
{
  "colors": ["#FF0000", "#00FF00", "#0000FF", "#FFFF00"],
  "shapes": ["circle", "star"],
  "animationStyles": ["fall", "rotate"],
  "density": 0.7,
  "duration": 5
}
`,
});

const customizeConfettiFlow = ai.defineFlow(
  {
    name: 'customizeConfettiFlow',
    inputSchema: CustomizeConfettiInputSchema,
    outputSchema: CustomizeConfettiOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
