// This file uses server-side code.
'use server';

/**
 * @fileOverview An AI-powered project suggestion tool for portfolio websites.
 *
 * This file defines a Genkit flow that takes a list of project descriptions
 * and returns a ranked list of suggestions for which projects to feature
 * on a portfolio website. It exports the following:
 *
 * - `suggestProjects` - A function that takes a list of project descriptions
 *   and returns a ranked list of suggested projects.
 * - `SuggestProjectsInput` - The input type for the `suggestProjects` function.
 * - `SuggestProjectsOutput` - The output type for the `suggestProjects` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectsInputSchema = z.object({
  projectDescriptions: z
    .array(
      z.string().describe('A description of a project to consider featuring.')
    )
    .describe('A list of project descriptions to choose from.'),
  desiredJob: z
    .string()
    .optional()
    .describe('The job the user is applying for.'),
});

export type SuggestProjectsInput = z.infer<typeof SuggestProjectsInputSchema>;

const SuggestProjectsOutputSchema = z.object({
  suggestedProjects: z
    .array(z.string())
    .describe(
      'A ranked list of project descriptions that are suggested to be featured.'
    ),
});

export type SuggestProjectsOutput = z.infer<typeof SuggestProjectsOutputSchema>;

const suggestProjectsPrompt = ai.definePrompt({
  name: 'suggestProjectsPrompt',
  input: {schema: SuggestProjectsInputSchema},
  output: {schema: SuggestProjectsOutputSchema},
  prompt: `You are an AI portfolio assistant, helping users decide which projects to feature on their website.

  Given the following project descriptions:

  {{#each projectDescriptions}}
  - {{{this}}}
  {{/each}}

  Return a ranked list of the projects that would be most impressive to a potential employer, given the user's desired job.

  Desired job: {{desiredJob}}
  `,
});

const suggestProjectsFlow = ai.defineFlow(
  {
    name: 'suggestProjectsFlow',
    inputSchema: SuggestProjectsInputSchema,
    outputSchema: SuggestProjectsOutputSchema,
  },
  async input => {
    const {output} = await suggestProjectsPrompt(input);
    return output!;
  }
);

export async function suggestProjects(input: SuggestProjectsInput): Promise<SuggestProjectsOutput> {
  return suggestProjectsFlow(input);
}

