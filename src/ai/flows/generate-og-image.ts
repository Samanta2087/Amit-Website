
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
      "The URL of the generated OG image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
});

export type GenerateOgImageOutput = z.infer<typeof GenerateOgImageOutputSchema>;

export async function generateOgImage(input: GenerateOgImageInput): Promise<GenerateOgImageOutput> {
  return generateOgImageFlow(input);
}

const ogImagePrompt = ai.definePrompt({
  name: 'ogImagePrompt',
  input: { schema: GenerateOgImageInputSchema },
  prompt: `An eye-catching Open Graph image for a social media post.
Content Title: {{title}}
Topic: {{topic}}
Author: {{author}}
Description: {{description}}
Use vibrant colors and engaging visuals to attract attention.`,
});


const generateOgImageFlow = ai.defineFlow(
  {
    name: 'generateOgImageFlow',
    inputSchema: GenerateOgImageInputSchema,
    outputSchema: GenerateOgImageOutputSchema,
  },
  async (input) => {
    const renderedPrompt = await ogImagePrompt.render({input});

    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: renderedPrompt.prompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    
    if (!media?.url) {
      throw new Error('Image generation failed to return a valid media URL.');
    }

    return {imageUrl: media.url};
  }
);
