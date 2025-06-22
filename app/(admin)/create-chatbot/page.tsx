"use client";
import Jumbotron from "@/components/Jumbotron";
import UpgradeModal from "@/components/UpgradeModal";
import { GET_CHATBOTS_BY_USER_ID } from "@/graphql/queries/queries";
import { useChatbotLimitGuard } from "@/hooks/useChatbotLimitGuard";
import { useCreateNewChatbot } from "@/services/chatbotService";
import { GetUserChatbotsResponse } from "@/types/types";
import { useQuery } from "@apollo/client";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Loading from "../loading";

const CreateChatbotPage = () => {
  const { user } = useUser();
  const [name, setName] = useState("");
  const [showUpgrade, setShowUpgrade] = useState(false);
  const router = useRouter();

  const { create } = useCreateNewChatbot();

  const { data: chatbotsByUser, loading: chatbotsLoading } =
    useQuery<GetUserChatbotsResponse>(GET_CHATBOTS_BY_USER_ID, {
      variables: {
        clerk_user_id: user?.id,
      },
      skip: !user?.id, // Skip the query if user is not available
    });

  const { limitReached, planName, subscriptionStatus, chatbotLimit, loading } =
    useChatbotLimitGuard(user?.id, chatbotsByUser?.chatbotsByUser?.length ?? 0);

  const handleCreateBot = async (e: FormEvent) => {
    e.preventDefault();

    if (limitReached) {
      setShowUpgrade(true);
      return;
    }

    try {
      if (!user?.id)
        throw new Error("User ID is required to create a chatbot.");

      const { data } = await create(user.id, name);

      const chatbotId = data?.insertChatbots?.id;
      if (!chatbotId) {
        throw new Error("Failed to create chatbot.");
      }

      setName("");
      router.push(`/edit-chatbot/${chatbotId}`);
    } catch (error) {
      console.error("There was an error creating Chatbot", error);
    }
  };

  if (!user) return null;
  if (chatbotsLoading) return <Loading />;
  return (
    <div className="p-5">
      <Jumbotron
        onChange={setName}
        chatBotName={name}
        title="Create"
        description="Create a new chatbot to assist you in your conversations with your customers"
        hasInput
        buttonTitle="Create Chatbot"
        placeHolderText="Chatbot Name..."
        handleSubmit={handleCreateBot}
      />
      {showUpgrade && (
        <UpgradeModal
          onClose={() => setShowUpgrade(false)}
          message={`Your (${planName}) plan allows ${chatbotLimit} chatbots.`}
        />
      )}
    </div>
  );
};

export default CreateChatbotPage;
