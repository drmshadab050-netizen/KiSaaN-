import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface VerificationResult {
  isVerified: boolean;
  confidence: number;
  reason: string;
  suggestedCredits: number;
}

/**
 * Verifies a farming activity based on a photo and metadata.
 */
export async function verifyActivity(
  activityType: string,
  photoBase64: string,
  notes: string
): Promise<VerificationResult> {
  if (!process.env.GEMINI_API_KEY) {
    // Return mock success if no API key for demo
    return {
      isVerified: true,
      confidence: 0.9,
      reason: "Local verification successful (Demo Mode)",
      suggestedCredits: 5.5
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            text: `You are an expert agronomist specialized in sustainable farming and carbon credits. 
            Verify if the provided image shows the activity: "${activityType}". 
            Notes from farmer: "${notes}".
            
            Analyze the image for:
            1. Evidence of the claimed activity.
            2. Sustainable practices (e.g., no-till, organic fertilizer).
            3. Environmental context.
            
            Return a JSON response with:
            - isVerified (boolean)
            - confidence (0-1)
            - reason (brief explanation)
            - suggestedCredits (number, estimate based on carbon impact)`
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: photoBase64
            }
          }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      isVerified: result.isVerified ?? false,
      confidence: result.confidence ?? 0,
      reason: result.reason ?? "Unable to analyze image",
      suggestedCredits: result.suggestedCredits ?? 0
    };
  } catch (error) {
    console.error("AI Verification failed:", error);
    return {
      isVerified: false,
      confidence: 0,
      reason: "Verification service error",
      suggestedCredits: 0
    };
  }
}
