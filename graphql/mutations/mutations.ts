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

export const DELETE_CHATBOT = gql`
  mutation DeleteChatbot($id: Int!) {
    deleteChatbots(id: $id) {
      name
      id
    }
  }
`;

export const UPDATE_CHATBOT = gql`
  mutation UpdateChatBot(
    $id: Int!
    $clerk_user_id: String
    $name: String
    $created_at: DateTime!
  ) {
    updateChatbots(
      id: $id
      clerk_user_id: $clerk_user_id
      name: $name
      created_at: $created_at
    ) {
      id
      name
    }
  }
`;

export const INSERT_MESSAGE = gql`
  mutation InsertMessage(
    $id: Int!
    $content: String!
    $created_at: DateTime!
    $sender: String!
  ) {
    insertMessages(
      chat_session_id: $id
      content: $content
      created_at: $created_at
      sender: $sender
    ) {
      id
      content
      created_at
      sender
    }
  }
`;

export const INSERT_GUEST = gql`
  mutation insertGuest(
    $name: String!
    $email: String!
    $created_at: DateTime!
  ) {
    insertGuests(name: $name, email: $email, created_at: $created_at) {
      id
      email
      name
      created_at
      chat_sessions {
        guest_id
        chatbot_id
      }
    }
  }
`;

export const INSERT_CHAT_SESSION = gql`
  mutation insertChatSession(
    $chatbot_id: Int!
    $created_at: DateTime!
    $guest_id: Int!
  ) {
    insertChat_sessions(
      chatbot_id: $chatbot_id
      created_at: $created_at
      guest_id: $guest_id
    ) {
      id
    }
  }
`;

export const CREATE_USER = gql`
  mutation insertUsers(
    $clerk_user_id: String!
    $created_at: DateTime!
    $email: String
    $plan_id: Int
    $stripe_customer_id: String
  ) {
    insertUsers(
      clerk_user_id: $clerk_user_id
      created_at: $created_at
      email: $email
      plan_id: $plan_id
      stripe_customer_id: $stripe_customer_id
    ) {
      clerk_user_id
      plan_id
      created_at
      stripe_customer_id
    }
  }
`;

export const CREATE_SUBSCRIPTION = gql`
  mutation CreateSubscription(
    $clerk_user_id: String!
    $plan_id: Int!
    $started_at: DateTime!
    $trial_expires_at: DateTime
  ) {
    insertSubscriptions(
      clerk_user_id: $clerk_user_id
      plan_id: $plan_id
      started_at: $started_at
      trial_expires_at: $trial_expires_at
      status: "active"
    ) {
      plan_id
      status
      started_at
      trial_expires_at
    }
  }
`;

export const UPDATE_SUBSCRIPTION_STATUS = gql`
  mutation UpdateSubscriptionStatus(
    $id: Int!
    $status: String!
    $canceled_at: DateTime
  ) {
    updateSubscriptions(id: $id, status: $status, canceled_at: $canceled_at) {
      id
      status
      canceled_at
    }
  }
`;

export const UPDATE_USER_PLAN = gql`
  mutation UpdateUserPlan($clerk_user_id: String!, $plan_id: Int!) {
    updateUsers(clerk_user_id: $clerk_user_id, plan_id: $plan_id) {
      clerk_user_id
      plan_id
    }
  }
`;

export const DELETE_SUBSCRIPTION = gql`
  mutation DeleteSubscription($id: Int!) {
    deleteSubscriptions(id: $id) {
      id
    }
  }
`;
