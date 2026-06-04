import { SITUATIONS } from "./data/templates";

export interface GenerateParams {
  situation: string;
  tone: 'polite' | 'balanced' | 'firm';
  channel: 'slack' | 'email' | 'teams';
  context?: string;
  variantIndex?: number;
}

export interface ReplyResult {
  responseText: string;
  proTip: string;
  guidance: string;
  tone: 'polite' | 'balanced' | 'firm';
  channel: 'slack' | 'email' | 'teams';
  situation: string;
  emailSubject?: string;
}

export async function generateReply(params: GenerateParams): Promise<ReplyResult> {
  // Check if future-ready AI mode is enabled
  if (process.env.NEXT_PUBLIC_USE_AI === 'true') {
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (e) {
      console.error("AI Generation failed, falling back to static templates:", e);
    }
  }

  // Fallback to static template lookup (MVP mode)
  const situationObj = SITUATIONS.find(s => s.id === params.situation) || SITUATIONS[0];
  const toneData = situationObj.responses[params.tone];
  const index = params.variantIndex || 0;

  let responseText = "";
  let emailSubject: string | undefined = undefined;

  // Map channels: slack and teams use slack templates, email uses email templates
  const channelKey = params.channel === 'email' ? 'email' : 'slack';
  const responsesList = toneData[channelKey];
  const responseItem = responsesList[index % responsesList.length];

  if (typeof responseItem === 'string') {
    responseText = responseItem;
  } else {
    // EmailResponse { subject, body }
    responseText = responseItem.body;
    emailSubject = responseItem.subject;
  }

  // If custom context is provided, we can append it dynamically as secondary info
  // or replace standard placeholders
  let customizedText = responseText;
  if (params.context) {
    // Simple placeholder replacement if they match
    // E.g. [reason] or [Topic] or [Project]
    const lowerContext = params.context.toLowerCase();
    if (lowerContext.includes("reason") || lowerContext.includes("because")) {
      customizedText = customizedText.replace(/\[reason\]/g, params.context);
    }
    if (lowerContext.includes("date") || lowerContext.includes("day")) {
      customizedText = customizedText.replace(/\[new date\]|\[new date\]|\[date\]/gi, params.context);
    }
  }

  return {
    responseText: customizedText,
    emailSubject,
    proTip: situationObj.proTip,
    guidance: situationObj.guidance,
    tone: params.tone,
    channel: params.channel,
    situation: params.situation,
  };
}
export type { Situation } from "./data/templates";
export type { Responses } from "./data/templates";
export type { EmailResponse } from "./data/templates";
export type { SlackResponse } from "./data/templates";
