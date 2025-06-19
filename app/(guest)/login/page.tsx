"use client";

import Avatar from "@/components/Avatar";
import { SignIn } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";
import React from "react";

const LoginPage = () => {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "Free";

  return (
    <div className="flex py-10 md:py-0 flex-col flex-1 justify-center items-center bg-[#f46494]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex-col flex items-center justify-center space-y-5 text-white">
          <div className="rounded-full bg-white p-5">
            <Avatar seed="Avery" className="h-60 w-60" />
          </div>

          <div className="text-center">
            <h1 className="text-4xl">Wingman</h1>
            <h2 className="text-base font-light">
              Your Customisable AI Chat Agent
            </h2>
            <h3 className="my-5 font-bold">Sign In to get started</h3>
          </div>
        </div>

        <SignIn
          routing="hash"
          fallbackRedirectUrl={`/after-login?plan=${plan}`}
        />
      </div>
    </div>
  );
};

export default LoginPage;
