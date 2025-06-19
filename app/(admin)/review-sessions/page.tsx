import ChatbotSessions from "@/components/ChatbotSessions";
import { GET_USER_CHATBOTS } from "@/graphql/queries/queries";
import { serverClient } from "@/lib/server/serverClient";
import {
  GetUserChatbotsResponse,
  GetUserChatbotsVariables,
} from "@/types/types";
import { auth } from "@clerk/nextjs/server";

const ReviewSessions = async () => {
  const { userId } = await auth();
  if (!userId) return;

  const {
    data: { chatbotsByUser },
  } = await serverClient.query<
    GetUserChatbotsResponse,
    GetUserChatbotsVariables
  >({
    query: GET_USER_CHATBOTS,
    variables: { userId },
  });

  if (!chatbotsByUser || chatbotsByUser.length === 0) {
    return (
      <div className="flex-1 px-10">
        <h1 className="text-xl lg:text-3xl font-semibold mt-10">
          No Chat Sessions Found
        </h1>
        <p className="mb-5">
          You have not created any chatbots yet. Please create a chatbot to
          start reviewing chat sessions.
        </p>
      </div>
    );
  }
  return (
    <div className="flex-1 px-10">
      <h1 className="text-xl lg:text-3xl font-semibold mt-10">Chat Sessions</h1>
      <h2 className="mb-5">
        Review all the chat sessions the chat bots have had with your customers
      </h2>
      {chatbotsByUser && <ChatbotSessions chatbots={chatbotsByUser} />}
    </div>
  );
};

export default ReviewSessions;
