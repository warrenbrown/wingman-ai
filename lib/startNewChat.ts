import client from "@/graphql/appolloClient";
import {
  INSERT_CHAT_SESSION,
  INSERT_GUEST,
  INSERT_MESSAGE,
} from "@/graphql/mutations/mutations";
import { gql } from "@apollo/client";

export const startNewChat = async (
  guestName: string,
  guestEmail: string,
  chatbotId: number
) => {
  const date = new Date().toISOString();
  try {
    // Create a new guest entry

    const guestResult = await client.mutate({
      mutation: INSERT_GUEST,
      variables: {
        name: guestName,
        email: guestEmail,
        created_at: date,
      },
    });

    const guestId = guestResult.data.insertGuests.id;

    // 2. Inialize a new chat session
    const chatSessionResult = await client.mutate({
      mutation: INSERT_CHAT_SESSION,
      variables: {
        chatbot_id: chatbotId,
        guest_id: guestId,
        created_at: date,
      },
    });

    const chatSessionId = chatSessionResult.data.insertChat_sessions.id;

    // Insert initial message

    await client.mutate({
      mutation: INSERT_MESSAGE,
      variables: {
        content: `Welcome ${guestName}, How may I be of assistance today?`,
        id: chatSessionId,
        created_at: date,
        sender: "ai",
      },
    });

    return chatSessionId;
  } catch (error) {
    console.log("Error starting new chat session", error);
  }
};
