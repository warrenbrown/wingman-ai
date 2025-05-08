"use client";
import { Chatbot } from "@/types/types";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@radix-ui/react-accordion";
import React from "react";
import Avatar from "./Avatar";
import Link from "next/link";
import TimeAgo from "react-timeago";

interface ChatbotSessionsProps {
  chatbots: Chatbot[];
}

const ChatbotSessions = ({ chatbots }: ChatbotSessionsProps) => {
  console.log(chatbots[0].chat_sessions[0].guests.name);

  return (
    <div className="bg-white">
      <Accordion type="single" collapsible>
        {chatbots.map((chatbot) => {
          const hasSessions = chatbot.chat_sessions.length > 0;
          return (
            <AccordionItem
              key={chatbot.id}
              value={`item-${chatbot.id}`}
              className="px-10 py-5"
            >
              {hasSessions ? (
                <>
                  <AccordionTrigger>
                    <div className="flex text-left items-center w-full">
                      <Avatar className="h-10 w-10" seed={chatbot.name} />
                      <div className="flex flex-1 justify-between space-x-4">
                        <p>{chatbot.name}</p>
                        <p className="pr-4 font-bold text-right">
                          {chatbot.chat_sessions.length} sessions
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-5 p-5 bg-gray-100 rounded-md ">
                    {chatbot.chat_sessions.map((session) => (
                      <Link
                        key={session.id}
                        href={`/review-sessions/${session.id}`}
                        className="p-10 relative bg-[#f46494] text-white rounded-md block"
                      >
                        <p className="text-lg font-bold ">
                          {session.guests?.name || "Anonymous"}
                        </p>
                        <p className="text-sm font-light">
                          {" "}
                          {session.guests.email || "No email provided"}{" "}
                        </p>
                        <p className="absolute top-5 right-5 text-sm">
                          <TimeAgo date={new Date(session.created_at)} />
                        </p>
                      </Link>
                    ))}
                  </AccordionContent>
                </>
              ) : (
                <p className="font-light">{chatbot.name} No (Sessions)</p>
              )}
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};

export default ChatbotSessions;
