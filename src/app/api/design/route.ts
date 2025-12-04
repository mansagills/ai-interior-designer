import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { DesignRequest } from '@/types/openai';

// Initialize OpenAI client with error handling
let openai: OpenAI | undefined;
try {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
} catch (error) {
  console.error('Failed to initialize OpenAI client:', error);
}

export async function POST(request: Request) {
  // Ensure we always return a valid JSON response
  const errorResponse = (message: string, status: number = 500) => {
    return NextResponse.json(
      { error: message },
      { status }
    );
  };

  try {
    // Check if OpenAI client is initialized
    if (!openai) {
      return errorResponse('OpenAI client not initialized', 500);
    }

    // Check if API key is set
    if (!process.env.OPENAI_API_KEY) {
      return errorResponse('OpenAI API key not configured', 500);
    }

    // Parse request body
    let body: DesignRequest;
    try {
      body = await request.json();
    } catch (error) {
      return errorResponse('Invalid request body', 400);
    }

    const { imageBase64, style, additionalPreferences, imageDescription, designPrompt, spaceType } = body;

    // Validate required fields
    if (!imageBase64) {
      return errorResponse('Image is required', 400);
    }
    if (!style) {
      return errorResponse('Style is required', 400);
    }
    if (!imageDescription) {
      return errorResponse('Room description is required', 400);
    }
    if (!spaceType || (spaceType !== 'interior' && spaceType !== 'exterior')) {
      return errorResponse('Please specify if the space is interior or exterior', 400);
    }

    // Generate design suggestions
    let completion;
    try {
      const readableStyle = style.charAt(0).toUpperCase() + style.slice(1);
      const userContent = [
        {
          type: 'text' as const,
          text: `Analyze the following ${spaceType} photo and reimagine it in a ${readableStyle} style.\n\nSpace summary: ${imageDescription}\nDesign scope: ${spaceType === 'interior' ? 'Interior architecture, finishes, and decor' : 'Exterior facade, landscaping, and lighting'}\nAdditional preferences: ${
            additionalPreferences?.trim() || 'None provided'
          }\nCustom prompt: ${designPrompt?.trim() || 'None provided'}\n\nReturn markdown with sections: # Concept Overview, ## Layout & Flow, ## Material & Finish Palette, ## Lighting & Accent Strategy, ## Styling Call-to-Actions.`,
        },
      ];

      if (imageBase64) {
        userContent.push({
          type: 'image_url' as const,
          image_url: {
            url: imageBase64,
            detail: 'high',
          },
        });
      }

      completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        temperature: 0.7,
        messages: [
          {
            role: 'system',
            content:
              'You are an award-winning architectural designer. Be practical, specify materials, and give step-by-step transformation ideas that balance aesthetics and feasibility.',
          },
          {
            role: 'user',
            content: userContent,
          },
        ],
      });
    } catch (error) {
      console.error('OpenAI API error:', error);
      return errorResponse('Failed to generate design suggestions', 500);
    }

    const designSuggestions = completion.choices[0].message.content || '';

    // Generate image
    let imageResponse;
    try {
      imageResponse = await openai.images.generate({
        model: 'dall-e-3',
        prompt: `Create a photorealistic ${
          spaceType === 'interior' ? 'interior' : 'exterior'
        } visualization inspired by the provided photo. Space description: ${imageDescription}. Target style: ${readableStyle}. ${
          designPrompt ? `Must include: ${designPrompt}. ` : ''
        }Emphasize premium finishes, accurate lighting, and believable proportions that feel ready for client presentation.`,
        n: 1,
        size: '1024x1024',
        quality: 'hd',
        style: 'natural',
      });
    } catch (error) {
      console.error('DALL-E API error:', error);
      return errorResponse('Failed to generate image', 500);
    }

    const generatedImageUrls = imageResponse.data.map((img: { url?: string }) => img.url || '');

    // Return success response
    return NextResponse.json({
      designSuggestions,
      generatedImageUrls,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return errorResponse('An unexpected error occurred');
  }
} 