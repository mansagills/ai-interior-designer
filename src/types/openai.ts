export type SpaceType = 'interior' | 'exterior';

export interface DesignRequest {
  imageBase64: string;
  style: string;
  spaceType: SpaceType;
  additionalPreferences?: string;
  imageDescription: string;
  designPrompt?: string;
}

export interface DesignResponse {
  designSuggestions: string;
  generatedImageUrls: string[];
}

export interface OpenAIError {
  error: {
    message: string;
    type: string;
    code: string;
  };
} 