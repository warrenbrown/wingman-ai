import { INSERT_MESSAGE } from "@/graphql/mutations/mutations";
import {
  GET_CHAT_SESSION_MESSAGES,
  GET_CHATBOT_BY_ID,
} from "@/graphql/queries/queries";
import { serverClient } from "@/lib/server/serverClient";
import {
  GetChatBotByIdResponse,
  GetChatBotByIdVariables,
  GetChatSessionMessagesResponse,
  GetChatSessionMessagesVariables,
} from "@/types/types";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { ChatCompletionMessageParam } from "openai/resources/index.mjs";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
});

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function POST(req: NextRequest) {
  const {
    chat_session_id,
    chatbot_id,
    content,
    name,
    clerk_user_id,
    guest_id,
  } = await req.json();
  console.log("guest_id: ", guest_id);

  try {
    // Step 1: Fetch chat bot characteristics from database

    const { data } = await serverClient.query<
      GetChatBotByIdResponse,
      GetChatBotByIdVariables
    >({
      query: GET_CHATBOT_BY_ID,
      variables: { id: chatbot_id },
    });
    const chatbot = data?.chatbots;

    if (!chatbot) {
      return NextResponse.json(
        { error: "Chatbot not found" },
        { status: 404, headers: corsHeaders }
      );
    }
    // Step 2: Fetch previous messages

    const { data: messagesData } = await serverClient.query<
      GetChatSessionMessagesResponse,
      GetChatSessionMessagesVariables
    >({
      query: GET_CHAT_SESSION_MESSAGES,
      variables: {
        id: chat_session_id,
      },
      fetchPolicy: "no-cache",
    });

    const previousMessages = messagesData?.chat_sessions?.messages;
    const formattedPrevMessages: ChatCompletionMessageParam[] =
      previousMessages.map((message) => ({
        role: message.sender === "ai" ? "system" : "user",
        name: message.sender === "ai" ? "system" : name,
        content: message.content,
      }));

    // Step 3: Combine characteristics into a system prompt

    const systemPrompt = chatbot.chatbot_characteristics
      .map((c) => c.content)
      .join(" + ");

    const messages: ChatCompletionMessageParam[] = [
      {
        role: "system",
        // name: "system",
        content: `You are a helpful assistant talking to ${name}.  
        If a generic question is asked which is not relevant or in 
        the same scope or domain as the points mentioned in the key 
        information section, kindly inform the user they are only allowed 
        to search for the specified content.  use Emoji's and users name where possible.  
        Here is some key information that you need to be aware of, 
        these are elements you may be asked about: ${systemPrompt}`,
      },
      ...formattedPrevMessages,
      {
        role: "user",
        name: name as string,
        content: content,
      },
    ];
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: messages,
      user: `${clerk_user_id}${guest_id}`,
    });

    const usage = response.usage; // { prompt_tokens, completion_tokens, total_tokens }
    console.log("RESPONSE LOOKING FOR CUSTOMID:", response);

    // Send a POST request to your token logging API
    await fetch(`${baseUrl}/api/tokens/log-usage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clerk_user_id,
        chatbot_id,
        prompt_tokens: usage?.prompt_tokens,
        completion_tokens: usage?.completion_tokens,
        total_tokens: usage?.total_tokens,
      }),
    });

    const aiResponse = response?.choices?.[0]?.message?.content?.trim();

    if (!aiResponse) {
      return NextResponse.json(
        { error: "Failed to generate AI response" },
        { status: 500, headers: corsHeaders }
      );
    }

    //  Step 4 Save the users message into the database

    await serverClient.mutate({
      mutation: INSERT_MESSAGE,
      variables: {
        id: chat_session_id,
        content,
        sender: "user",
        created_at: new Date().toISOString(),
      },
    });

    // Step 5 Save AI response into the database
    const aiMessageResult = await serverClient.mutate({
      mutation: INSERT_MESSAGE,
      variables: {
        id: chat_session_id,
        content: aiResponse,
        sender: "ai",
        created_at: new Date().toISOString(),
      },
    });

    // Step 6: Return the AI's response to the client

    return NextResponse.json(
      {
        id: aiMessageResult?.data?.insertMessages?.id,
        content: aiResponse,
      },
      { headers: corsHeaders }
    );
  } catch (error) {
    console.error("Error sending message", error);
    return NextResponse.json({ error }, { status: 500, headers: corsHeaders });
  }
}
