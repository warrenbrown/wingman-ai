"use client";
import IconTextBox from "@/components/IconTextBox";
import { BotMessageSquare, PencilLine, Search } from "lucide-react";
import Link from "next/link";
import React from "react";

const Sidebar = () => {
  return (
    <div className=" bg-white text-white p-5 ">
      <ul className="gap-5 flex lg:flex-col ">
        <IconTextBox
          title="Create"
          subtitle="New Chatbot"
          Icon={BotMessageSquare}
          slug="create-chatbot"
        />

        <IconTextBox
          title="Edit"
          subtitle="Chatbots"
          Icon={PencilLine}
          slug="edit-chatbots"
        />
        <IconTextBox
          title="View"
          subtitle="Sessions"
          Icon={Search}
          slug="review-sessions"
        />
      </ul>
    </div>
  );
};

export default Sidebar;
