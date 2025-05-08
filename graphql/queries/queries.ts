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

export const GET_CHATBOTS_BY_USER_ID = gql`
  query GetChatbotsByUserId($clerk_user_id: String!) {
    chatbotsListByClerkUserId(clerk_user_id: $clerk_user_id) {
      id
      name
      created_at
      chatbot_characteristics {
        content
      }
      chat_sessions {
        id
      }
    }
  }
`;

export const GET_USER_CHATBOTS = gql`
  query GetUserChatbots($userId: String!) {
    chatbotsByUser(clerk_user_id: $userId) {
      id
      name
      chat_sessions {
        id
        created_at
        guests {
          name
          email
        }
      }
    }
  }
`;

// queryAuthor(filter: { name: { anyofterms: "Lee" } })
// user_2wiimfm2HIC1hutRm2M0kLlsyYP
// query {
//   queryPost(filter: { id: ["0x1", "0x2", "0x3", "0x4"] }) {
//     id
//     title
//     text
//     datePublished
//   }
// }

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
