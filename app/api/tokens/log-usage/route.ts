// app/api/tokens/log-usage/route.ts
import { sql } from "@/lib/server/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      clerk_user_id,
      chatbot_id,
      prompt_tokens,
      completion_tokens,
      total_tokens,
    } = body;

    console.log("LOGGING CLERK USER ID", clerk_user_id);

    await sql`
      INSERT INTO token_usage (
        clerk_user_id, chatbot_id, prompt_tokens, completion_tokens, total_tokens
      ) VALUES (
        ${clerk_user_id}, ${chatbot_id}, ${prompt_tokens}, ${completion_tokens}, ${total_tokens}
      )
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error logging token usage:", error);
    return NextResponse.json(
      { success: false, error: "Failed to log token usage" },
      { status: 500 }
    );
  }
}
