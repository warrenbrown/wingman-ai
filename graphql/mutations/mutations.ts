import { gql } from "@apollo/client";

export const CREATE_CHATBOT = gql`
  mutation CreateChatbot(
    $clerk_user_id: String!
    $name: String!
    $createdAt: DateTime!
  ) {
    insertChatbots(
      clerk_user_id: $clerk_user_id
      name: $name
      created_at: $createdAt
    ) {
      id
      name
      created_at
    }
  }
`;

export const REMOVE_CHARACTERISTIC = gql`
  mutation DeleteChatbotCharacteristics($id: Int!) {
    deleteChatbot_characteristics(id: $id) {
      id
      content
    }
  }
`;

export const CREATE_CHATBOT_CHARACTERISTIC = gql`
  mutation CreateChatbotCharacteristics(
    $chatbot_id: Int!
    $content: String!
    $createdAt: DateTime!
  ) {
    insertChatbot_characteristics(
      chatbot_id: $chatbot_id
      content: $content
      created_at: $createdAt
    ) {
      id
      content
      chatbot_id
    }
  }
`;
