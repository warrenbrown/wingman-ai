import { gql } from "@apollo/client";

export const GET_CHATBOT_BY_ID = gql`
  query GetChatBotById($id: Int!) {
    chatbots(id: $id) {
      created_at
      id
      name
      chatbot_characteristics {
        id
        content
        created_at
      }
      chat_sessions {
        id
        created_at
        guest_id
        messages {
          id
          content
          created_at
        }
      }
    }
  }
`;
// query MyQuery3 {
//     chatbots(id: 3) {
//       created_at
//       id
//       name
//       chatbot_characteristics {
//         id
//         content
//         created_at
//       }
//       chat_sessions {
//         id
//         created_at
//         guest_id
//         messages {
//           id
//           content
//           created_at
//         }
//       }
//     }
//   }
