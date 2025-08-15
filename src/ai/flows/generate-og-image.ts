'use server';

/**
 * @fileOverview A flow for generating dynamic Open Graph (OG) images for social media sharing.
 *
 * - generateOgImage - A function that generates the OG image.
 * - GenerateOgImageInput - The input type for the generateOgImage function.
 * - GenerateOgImageOutput - The return type for the generateOgImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOgImageInputSchema = z.object({
  title: z.string().describe('The title of the content.'),
  description: z.string().describe('A brief description of the content.'),
  author: z.string().describe('The author of the content.'),
  topic: z.string().describe('The topic of the content.'),
  userContext: z
    .string()
    .optional()
    .describe('Information about the user sharing the content.'),
});

export type GenerateOgImageInput = z.infer<typeof GenerateOgImageInputSchema>;

const GenerateOgImageOutputSchema = z.object({
  imageUrl: z
    .string()
    .describe(
      'The URL of the generated OG image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Ensure this matches expected data URI format
    ),
});

export type GenerateOgImageOutput = z.infer<typeof GenerateOgImageOutputSchema>;

export async function generateOgImage(input: GenerateOgImageInput): Promise<GenerateOgImageOutput> {
  return generateOgImageFlow(input);
}

const generateOgImagePrompt = ai.definePrompt({
  name: 'generateOgImagePrompt',
  input: {schema: GenerateOgImageInputSchema},
  output: {schema: GenerateOgImageOutputSchema},
  prompt: `You are an image generation expert specializing in creating eye-catching Open Graph images for social media. Based on the content details and user context, create a visually appealing image that will maximize click-through rates.

Content Title: {{{title}}}
Content Description: {{{description}}}
Content Author: {{{author}}}
Content Topic: {{{topic}}}
User Context: {{{userContext}}}

Generate an image that highlights the most important aspects of the content. Use vibrant colors and engaging visuals to attract attention.
Consider the user's context when deciding which elements to emphasize. For example, if the user is known to be interested in a specific aspect of the topic, highlight that aspect in the image.

Output should be a URL as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'.`, // Enforce data URI format in the prompt
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const generateOgImageFlow = ai.defineFlow(
  {
    name: 'generateOgImageFlow',
    inputSchema: GenerateOgImageInputSchema,
    outputSchema: GenerateOgImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: [
        {
          text: `Generate an engaging Open Graph image for social media sharing, emphasizing the title: ${input.title}, description: ${input.description}, author: ${input.author}, and topic: ${input.topic}. Contextualize based on user context: ${input.userContext}.`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    return {imageUrl: media!.url};
  }
);
