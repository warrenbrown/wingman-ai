"use client";
import { useEffect, useState } from "react";

export const ThinkingBubble = () => {
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : "."));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className=" chat-bubble text-white rounded-xl chat-bubble-primary bg-[#f46494] animate-pulse w-fit">
      {dots}
    </p>
  );
};
