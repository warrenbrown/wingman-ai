"use client";
import { Message } from "@/types/types";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef } from "react";
import Avatar from "./Avatar";
import { UserCircle } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MessagesProps {
  messages: Message[];
  chatSessionId: number;
  chatbotName: string;
  guestName: string;
}
const Messages = ({
  messages,
  chatSessionId,
  chatbotName,
  guestName,
}: MessagesProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const isReviewPage = path.includes("review-sessions");

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!messages) return;

  return (
    <div className="flex-1 flex flex-col overflow-y-auto space-y-10 py-10 px-5 bg-white rounded-lg">
      {messages.map((message) => {
        const isSender = message.sender !== "user";
        return (
          <div
            key={message.id}
            className={`chat ${isSender ? "chat-start" : "chat-end"} relative`}
          >
            {isReviewPage && (
              <p className="absolute -bottom-5 text-xs text-gray-300">
                sent {new Date(message.created_at).toLocaleString()}
              </p>
            )}

            <div className={`chat-image avatar w-10 ${!isSender && "-mr-4"}`}>
              {isSender ? (
                <Avatar
                  seed={chatbotName}
                  className="h-12 w-12 bg-white rounded-full border-2 border-[#2991ee]"
                />
              ) : (
                <UserCircle className="text-[#f46494] h-12 w-12" />
              )}
            </div>
            <p
              className={`chat-bubble text-white rounded-xl ${
                isSender
                  ? "chat-bubble-primary bg-[#f46494]"
                  : "chat-bubble-secondary bg-gray-200 text-gray-900"
              }`}
            >
              {message.content}
            </p>
          </div>
        );
      })}
      <div></div>
    </div>
  );
};

export default Messages;
