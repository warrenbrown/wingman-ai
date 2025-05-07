"use client";
import Jumbotron from "@/app/components/Jumbotron";
import { CREATE_CHATBOT } from "@/graphql/mutations/mutations";

import { useMutation } from "@apollo/client";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import React, { FormEvent, useState } from "react";

const CreateChatbotPage = () => {
  const { user } = useUser();
  const [name, setName] = useState("");
  const router = useRouter();

  console.log(name);

  const [createChatbot] = useMutation(CREATE_CHATBOT, {
    variables: {
      clerk_user_id: user?.id,
      name,
      createdAt: new Date().toISOString(),
    },
  });

  const handleCreateBot = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const data = await createChatbot();
      setName("");
      router.push(`/edit-chatbot/${data.data.insertChatbots.id}`);
      console.log("DATA:", data);
    } catch (error) {
      console.error("There was an error creating Chatbot", error);
    }
  };

  if (!user) return null;
  return (
    <div className="p-5">
      <Jumbotron
        onChange={setName}
        chatBotName={name}
        title="Create"
        description="Create a new chatbot to assist you in your conversations with your customers"
        hasInput
        exampleText="Example: Customer Support Chatbot"
        buttonTitle="Create Chatbot"
        placeHolderText="Chatbot Name..."
        handleSubmit={handleCreateBot}
      />
    </div>
  );
};

export default CreateChatbotPage;
