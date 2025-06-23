export interface Plan {
  id: number;
  name: string;
  price: number;
  features: Record<string, any>;
}

export interface User {
  id: number;
  clerk_id: string;
  plan_id: number;
  created_at: string;
  plan?: Plan;
}
export interface Chatbot {
  id: number;
  clerk_user_id: string;
  name: string;
  created_at: string;
  chatbot_characteristics: ChatbotCharacteristics[];
  chat_sessions: ChatSessions[];
}
export interface ChatbotCharacteristics {
  id: number;
  chatbot_id: number;
  content: string;
  created_at: string;
}

export interface ChatSessions {
  id: number;
  clerk_user_id: string;
  guests: Guest;
  created_at: string;
}

export interface Guest {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface Message {
  id: number;
  chat_session_id: number;
  content: string;
  sender: "ai" | "user";
  created_at: string;
}

export interface ChatSessionMessages {
  chat_sessions: {
    id: number;
    created_at: string;
    messages: Message[];
    guests: {
      name: string;
      email: string;
    };
    chatbots: {
      name: string;
    };
  };
}

export interface TokenUsage {
  id: number;
  clerk_user_id: string;
  chatbot_id: number;
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  created_at: string;
}

export interface GetChatBotByIdResponse {
  chatbots: Chatbot;
}
export interface GetChatBotByIdVariables {
  id: string;
}
export interface GetChatBotByUserData {
  chatbotsByUser: Chatbot[];
}
export interface GetChatBotByUserDataVariables {
  clerk_user_id: string;
}

export interface GetUserChatbotsResponse {
  chatbotsByUser: Chatbot[];
}
export interface GetUserChatbotsVariables {
  userId: string;
}
export interface GetChatSessionMessagesResponse {
  chat_sessions: {
    id: number;
    created_at: string;
    messages: Message[];
    guests: {
      name: string;
      email: string;
    };
    chatbots: {
      name: string;
    };
  };
}
export interface GetChatSessionMessagesVariables {
  id: number;
}

export interface GetPlanByNameResponse {
  plan: Plan;
}

export interface GetUserByClerkIdResponse {
  usersByClerkId: User | null;
}

export interface GetUserChatbotsListResponse {
  chatbotsByUser: Chatbot[];
}

export interface GetTokenUsageByUserResponse {
  tokenUsageByUser: TokenUsage[];
}
