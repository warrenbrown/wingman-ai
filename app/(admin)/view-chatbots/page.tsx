import ChatbotDetails from "@/components/ChatbotDetails";
import { Button } from "@/components/ui/button";
import { GET_CHATBOTS_BY_USER_ID } from "@/graphql/queries/queries";
import { serverClient } from "@/lib/server/serverClient";
import {
  GetChatBotByUserData,
  GetChatBotByUserDataVariables,
} from "@/types/types";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

export const dynamic = "force-dynamic";

const ViewChatbots = async () => {
  const { userId } = await auth();

  if (!userId) return;
  // Get ChatBotsbyuser

  const { data: chatbotsListByClerkUserId } = await serverClient.query<
    GetChatBotByUserData,
    GetChatBotByUserDataVariables
  >({
    query: GET_CHATBOTS_BY_USER_ID,
    variables: {
      clerk_user_id: userId,
    },
  });

  return (
    <div className="flex-1 pb-20 p-10">
      <h1 className="text-xl lg:text-3xl font-semibold mb-5">
        Active Chatbots
      </h1>

      {chatbotsListByClerkUserId.chatbotsListByClerkUserId.length === 0 && (
        <div>
          <p>
            You have not created any chatbots yet, Click on the button below to
            create one.
          </p>
          <Link href={"/create-chatbot"}>
            <Button className="bg-[#f46494] text-white rounded-md mt-5">
              Create Chatbot
            </Button>
          </Link>
        </div>
      )}
      <ul className="space-y-5 flex flex-col">
        {chatbotsListByClerkUserId &&
          chatbotsListByClerkUserId?.chatbotsListByClerkUserId?.map(
            (chatbot) => (
              <Link href={`edit-chatbot/${chatbot.id}`} key={chatbot.id}>
                <ChatbotDetails chatbot={chatbot} />
              </Link>
            )
          )}
      </ul>
    </div>
  );
};

export default ViewChatbots;
