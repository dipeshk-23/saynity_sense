import { NextResponse } from "next/server";
import { geminiFlash, hasGeminiCreds } from "@/lib/gemini";
import { supabase, hasSupabaseCreds } from "@/lib/supabase";
import { SITUATIONS } from "@/lib/data/templates";

export async function POST(request: Request) {
  try {
    const { situation, tone, channel, context } = await request.json();

    if (!situation || !tone || !channel) {
      return NextResponse.json(
        { error: "Missing required fields: situation, tone, channel" },
        { status: 400 }
      );
    }

    // Verify Premium subscription internally from the Database profiles table
    let isPremiumUser = false;
    let userId = null;

    if (hasSupabaseCreds) {
      try {
        const authHeader = request.headers.get("authorization");
        if (authHeader && authHeader.startsWith("Bearer ")) {
          const token = authHeader.substring(7);
          const { data: { user } } = await supabase.auth.getUser(token);
          if (user) {
            userId = user.id;
            const { data: profile } = await supabase
              .from("profiles")
              .select("is_premium")
              .eq("id", user.id)
              .single();
            
            if (profile && profile.is_premium) {
              isPremiumUser = true;
            }
          }
        }
      } catch (authErr) {
        console.error("Failed to check user premium status in API route:", authErr);
      }
    }

    // Secure Gate: Reject request if user has no premium access and requests premium features
    if (!isPremiumUser) {
      if (context && context.trim().length > 0) {
        return NextResponse.json(
          { error: "Adding custom context is a premium feature. Please upgrade to unlock." },
          { status: 403 }
        );
      }
    }

    if (!hasGeminiCreds || !geminiFlash) {
      return NextResponse.json(
        { error: "Gemini API credentials not configured" },
        { status: 500 }
      );
    }

    // Resolve details from template metadata to inject into prompt context
    const situationMetadata = SITUATIONS.find((s) => s.id === situation);
    const situationName = situationMetadata?.label || situation;
    const situationDesc = situationMetadata?.description || "";

    // Build instruction prompt
    const prompt = `
You are Saynity, a workplace communication copilot designed to reduce workplace anxiety and decision fatigue.
Your task is to draft a professional response for a worker facing a difficult workplace situation.

Situation: "${situationName}" (${situationDesc})
Vibe/Tone: "${tone}" (options: polite, balanced, firm)
Target Channel: "${channel}" (options: slack, email, teams)
Custom context details provided by the user: "${context || "None"}"

Please output a JSON object containing the following keys:
1. "slackReply": A concise, natural, and punchy reply (usually 1-3 sentences) suitable for Slack or Microsoft Teams. Do not use corporate fluff.
2. "emailSubject": A clean, professional subject line.
3. "emailBody": A full email body draft, keeping paragraph structure clean with newlines.
4. "proTip": Actionable advice on how to handle the emotional or mechanical aspect of this situation (e.g. "Do not sound apologetic").
5. "guidance": Strategic timing advice on *when* to send this reply (e.g. "Wait 24 hours to sleep on it", "Send now during business hours").

Ensure the response format is pure JSON matching this TypeScript type:
{
  "slackReply": string;
  "emailSubject": string;
  "emailBody": string;
  "proTip": string;
  "guidance": string;
}
`;

    // Execute generation with JSON enforcement configuration
    const result = await geminiFlash.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const text = result.response.text();
    const data = JSON.parse(text);

    // Format output to match standard ReplyResult
    const responsePayload = {
      responseText: channel === "email" ? data.emailBody : data.slackReply,
      emailSubject: channel === "email" ? data.emailSubject : undefined,
      proTip: data.proTip,
      guidance: data.guidance,
      tone,
      channel,
      situation,
    };

    // Attempt to log event in Supabase generations log if configured
    if (hasSupabaseCreds) {
      try {
        await supabase.from("generations").insert([
          {
            user_id: userId,
            situation,
            tone,
            channel,
            context: context || null,
            generated_response: responsePayload,
            is_ai_generated: true,
          },
        ]);
      } catch (logErr) {
        console.error("Failed to log AI generation event:", logErr);
      }
    }

    return NextResponse.json(responsePayload);
  } catch (err: any) {
    console.error("Generate API error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to generate reply" },
      { status: 500 }
    );
  }
}
