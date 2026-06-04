import { NextResponse } from "next/server";
import { supabase, hasSupabaseCreds } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { email, situation, role, situations } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    if (!hasSupabaseCreds) {
      console.log(`Mock Waitlist: Registered ${email} | Role: ${role} | Faced Situations: ${situations?.join(", ") || "None"}`);
      return NextResponse.json({ success: true, message: "Added to waitlist successfully (mock)!" });
    }

    let insertObj: any = {
      email,
      situation: situation || null,
      role: role || null,
      situations: situations ? situations.join(", ") : null,
    };

    let { data, error } = await supabase.from("waitlist").insert([insertObj]);

    if (error) {
      // Fallback if role or situations columns do not exist yet in Supabase table
      if (error.code === "42703") {
        console.warn("Waitlist table missing 'role' or 'situations' columns. Retrying with basic fields.");
        const retryResult = await supabase.from("waitlist").insert([
          {
            email,
            situation: situation || null,
          },
        ]);
        if (retryResult.error) {
          if (retryResult.error.code === "23505") {
            return NextResponse.json({ error: "This email is already registered." }, { status: 409 });
          }
          throw retryResult.error;
        }
        data = retryResult.data;
      } else {
        if (error.code === "23505") {
          return NextResponse.json({ error: "This email is already registered." }, { status: 409 });
        }
        throw error;
      }
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("Waitlist API failed:", err);
    return NextResponse.json({ error: err.message || "Failed to submit request" }, { status: 500 });
  }
}
