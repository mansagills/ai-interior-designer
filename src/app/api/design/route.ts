import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { DesignRequest, DesignResponse } from '@/types/openai';

// Initialize OpenAI client with error handling
let openai: OpenAI | undefined;
try {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
} catch (error) {
  console.error('Failed to initialize OpenAI client:', error);
}

// Initialize Gemini client with error handling
let gemini: GoogleGenerativeAI | undefined;
try {
  gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
} catch (error) {
  console.error('Failed to initialize Gemini client:', error);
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

    const { imageBase64, style, additionalPreferences, imageDescription, designPrompt } = body;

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

    // Generate design suggestions
    let completion;
    try {
      completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert interior designer. Provide detailed design suggestions based on the uploaded image and selected style.'
          },
          {
            role: 'user',
            content: `Image description: ${imageDescription}\nStyle: ${style}\nAdditional preferences: ${additionalPreferences || 'None'}\nDesign prompt: ${designPrompt || 'None'}\n\nPlease provide detailed design suggestions in markdown format.`
          }
        ],
      });
    } catch (error) {
      console.error('OpenAI API error:', error);
      return errorResponse('Failed to generate design suggestions', 500);
    }

    const designSuggestions = completion.choices[0].message.content || '';

    // Generate image using Gemini 3.0 nano banana
    let generatedImageUrls: string[] = [];
    try {
      // Check if Gemini client is initialized
      if (!gemini) {
        return errorResponse('Gemini client not initialized', 500);
      }

      // Check if Gemini API key is set
      if (!process.env.GEMINI_API_KEY) {
        return errorResponse('Gemini API key not configured', 500);
      }

      // Use Gemini 3.0 nano banana model for image generation
      // Note: Model name may need adjustment based on actual Gemini 3.0 API
      const model = gemini.getGenerativeModel({ 
        model: 'gemini-3.0-nano-banana' 
      });

      const imagePrompt = `Create a photorealistic interior design visualization of a ${imageDescription} in ${style} style. ${designPrompt ? `Incorporate these elements: ${designPrompt}` : ''} Make it look like a professional interior design photograph.`;

      // Generate image using Gemini
      const result = await model.generateContent(imagePrompt);
      const response = await result.response;
      
      // Extract image data from response
      // Gemini 3.0 may return images in different formats
      const candidates = response.candidates;
      
      if (candidates && candidates.length > 0) {
        const candidate = candidates[0];
        const content = candidate.content;
        
        if (content && content.parts) {
          for (const part of content.parts) {
            // Check if part contains inline image data
            if ('inlineData' in part && part.inlineData) {
              const base64Image = part.inlineData.data;
              const mimeType = part.inlineData.mimeType || 'image/png';
              generatedImageUrls.push(`data:${mimeType};base64,${base64Image}`);
            }
            // Check if part contains text with image URL
            else if ('text' in part && part.text) {
              const text = part.text.trim();
              // Check if text contains a URL
              const urlMatch = text.match(/https?:\/\/[^\s\)]+/);
              if (urlMatch) {
                generatedImageUrls.push(urlMatch[0]);
              }
            }
          }
        }
      }
      
      // Fallback: try to extract from response text
      if (generatedImageUrls.length === 0) {
        try {
          const responseText = response.text();
          if (responseText) {
            // Try to find URLs in the response
            const urlMatches = responseText.match(/https?:\/\/[^\s\)]+/g);
            if (urlMatches && urlMatches.length > 0) {
              generatedImageUrls.push(...urlMatches);
            } else {
              // If response looks like base64, treat it as such
              const base64Pattern = /^[A-Za-z0-9+/=]+$/;
              const cleanText = responseText.trim().replace(/\s/g, '');
              if (cleanText.length > 100 && base64Pattern.test(cleanText)) {
                generatedImageUrls.push(`data:image/png;base64,${cleanText}`);
              }
            }
          }
        } catch (textError) {
          console.warn('Could not extract text from response:', textError);
        }
      }

      // If no image was generated, return error
      if (generatedImageUrls.length === 0) {
        console.error('Gemini response structure:', JSON.stringify(response, null, 2));
        return errorResponse('Failed to extract image from Gemini response. Please check the API response format.', 500);
      }
    } catch (error: any) {
      console.error('Gemini API error:', error);
      const errorMessage = error?.message || 'Unknown error';
      return errorResponse(`Failed to generate image with Gemini: ${errorMessage}`, 500);
    }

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