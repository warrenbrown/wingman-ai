import { gql } from "@apollo/client";

export const GET_CHATBOT_BY_ID = gql`
  query GetChatBotById($id: String!) {
    chatbots(id: $id) {
      clerk_user_id
      created_at
      id
      name
    }
  }
`;
