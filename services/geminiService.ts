
import { GoogleGenAI, Type } from "@google/genai";
import { AISermonData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const sermonAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    transcript: { type: Type.STRING, description: 'A realistic transcription of the sermon based on the context.' },
    summary: { type: Type.STRING, description: 'Comprehensive summary of the message.' },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Key takeaways from the sermon.'
    },
    scriptures: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Biblical references used in the sermon.'
    },
    devotionals: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          title: { type: Type.STRING },
          verse: { type: Type.STRING },
          message: { type: Type.STRING },
          reflection: { type: Type.STRING }
        },
        required: ['day', 'title', 'verse', 'message', 'reflection']
      },
      description: '7-day devotional series based on the sermon.'
    },
    highlightClips: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          startTime: { type: Type.STRING },
          endTime: { type: Type.STRING },
          description: { type: Type.STRING },
          caption: { type: Type.STRING }
        },
        required: ['startTime', 'endTime', 'description', 'caption']
      }
    },
    socialMediaCaptions: {
      type: Type.OBJECT,
      properties: {
        tiktok: { type: Type.STRING },
        reels: { type: Type.STRING },
        shorts: { type: Type.STRING }
      },
      required: ['tiktok', 'reels', 'shorts']
    }
  },
  required: ['transcript', 'summary', 'keyPoints', 'scriptures', 'devotionals', 'highlightClips', 'socialMediaCaptions']
};

export async function analyzeSermon(title: string, description: string, base64Video?: string): Promise<AISermonData> {
  const model = 'gemini-3-flash-preview';
  
  let prompt = `Analyze this sermon for Cornerstone Restoration Gospel Ministry.
  Title: ${title}
  Description: ${description}
  
  Please provide:
  1. A realistic transcription.
  2. A summary.
  3. Key biblical points.
  4. Scripture references.
  5. A 7-day daily devotional series based on the core message.
  6. Suggestions for 3-5 short clips (30-90s) with captions.
  7. Optimized captions for TikTok, Instagram Reels, and YouTube Shorts.`;

  const contents: any[] = [{ text: prompt }];

  if (base64Video) {
    contents.push({
      inlineData: {
        mimeType: 'video/mp4',
        data: base64Video
      }
    });
  }

  const response = await ai.models.generateContent({
    model,
    contents: { parts: contents },
    config: {
      responseMimeType: "application/json",
      responseSchema: sermonAnalysisSchema,
    },
  });

  try {
    return JSON.parse(response.text || '{}') as AISermonData;
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("Sermon analysis failed. Please try again.");
  }
}
