import { Chatbot } from "@/types/types";
import React from "react";
import Avatar from "./Avatar";

interface ChatbotDetailsProps {
  chatbot: Chatbot;
}

const ChatbotDetails = ({ chatbot }: ChatbotDetailsProps) => {
  return (
    <li className="relative p-10 bg-white max-w-3xl rounded-md ">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Avatar seed={chatbot.name} />
          <h2 className="text-xl font-bold">{chatbot.name}</h2>
        </div>
        <p className="absolute top-5 right-5 text-xs text-gray-400">
          Created: {new Date(chatbot.created_at).toLocaleString()}
        </p>
      </div>
      <hr className="mt-2" />
      <div className="grid grid-cols-2 gap-10 md:gap-5 p-5">
        <h3 className="italic ">Characteristics:</h3>
        <ul className="text-xs">
          {!chatbot.chatbot_characteristics.length && (
            <p>No characteristics added yet.</p>
          )}

          {chatbot &&
            chatbot.chatbot_characteristics.map((characteristic) => (
              <li key={characteristic?.id} className="list-disc break-words">
                {characteristic.content}
              </li>
            ))}
        </ul>
        <h3 className="italic"># of Sessions:</h3>
        <p>{chatbot.chat_sessions.length}</p>
      </div>
    </li>
  );
};

export default ChatbotDetails;
