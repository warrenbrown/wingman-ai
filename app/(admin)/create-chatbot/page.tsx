import Jumbotron from "@/app/components/Jumbotron";
import React from "react";

const CreateChatbotPage = () => {
  return (
    <div className="p-5">
      <Jumbotron
        title="Create"
        description="Create a new chatbot to assist you in your conversations with your customers"
        hasInput
        exampleText="Example: Customer Support Chatbot"
        buttonTitle="Create Chatbot"
        placeHolderText="Chatbot Name..."
      />
    </div>
  );
};

export default CreateChatbotPage;
