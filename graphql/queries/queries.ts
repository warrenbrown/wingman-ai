import { gql } from "@apollo/client";

export const GET_CHATBOT_BY_ID = gql`
  query GetChatBotById($id: Int!) {
    chatbots(id: $id) {
      created_at
      id
      name
      clerk_user_id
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
    chatbotsByUser: chatbotsListByClerkUserId(clerk_user_id: $clerk_user_id) {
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

export const GET_CHAT_SESSION_MESSAGES = gql`
  query GetChatSessionMessages($id: Int!) {
    chat_sessions(id: $id) {
      id
      created_at
      messages {
        id
        created_at
        content
        sender
      }
      chatbots {
        name
      }
      guests {
        name
        email
      }
    }
  }
`;

export const GET_PLAN = gql`
  query GetPlanByName($name: String!) {
    plan: plansUsingplans_name_key(name: $name) {
      id
      name
      price
    }
  }
`;

export const GET_USER_BY_CLERK_ID = gql`
  query GetUserByClerkId($clerk_user_id: String!) {
    users(clerk_user_id: $clerk_user_id) {
      clerk_user_id
      plan_id
      created_at
      plans {
        id
        name
        characteristic_limit
        chatbot_limit
      }
    }
  }
`;

export const GET_SUBSCRIPTIONS_BY_USER = gql`
  query GetSubscriptionsByUser($clerk_user_id: String!) {
    subscriptionsByUser(clerk_user_id: $clerk_user_id) {
      id
      status
      started_at
      canceled_at
      plan {
        id
        name
        price_cents
        interval
      }
    }
  }
`;

export const GET_TOKEN_USAGE = gql`
  query GetTokenUsageByUser($clerk_user_id: String!) {
    tokenUsageByUser(clerk_user_id: $clerk_user_id) {
      chatbot_id
      clerk_user_id
      completion_tokens
      created_at
      id
      prompt_tokens
      total_tokens
    }
  }
`;

export const GET_TOTAL_TOKEN_USAGE = gql`
  query GetTotalUserTokenUsage {
    token_usage_total_by_user(clerk_user_id: "user_abc123") {
      clerk_user_id
      total_prompt_tokens
      total_completion_tokens
      total_tokens
    }
  }
`;
