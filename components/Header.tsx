"use client";
import {
  SignedOut,
  SignInButton,
  SignUpButton,
  SignedIn,
  UserButton,
  useUser,
  useAuth,
} from "@clerk/nextjs";
import Link from "next/link";
import React from "react";
import Avatar from "./Avatar";
import { Badge } from "./ui/badge";
import { useUserPlan } from "@/hooks/useUserPlan";

const Header = () => {
  // Get Clerk user ID
  const { userId } = useAuth();
  const { planName } = useUserPlan(userId ?? undefined);
  if (!userId) return;
  return (
    <header className="flex justify-between bg-white shadow-sm text-gray-800 p-5">
      <Link className="flex items-center text-4xl font-thin gap-2" href={"/"}>
        <Avatar seed="Avery" />
        <div className="space-y-1">
          <h1 className="font-medium text-gray-500">WingMan</h1>
          <h2 className="text-sm">Your Customizable AI Chat Agent</h2>
        </div>
      </Link>
      <div className="flex items-center">
        <SignedIn>
          <div className="relative">
            <UserButton />
            <Badge
              className="absolute -bottom-1 -right-1 px-1.5 py-0.5 text-[8px] rounded-full border border-white bg-white shadow"
              variant="outline"
            >
              {planName.toUpperCase()}
            </Badge>
          </div>
        </SignedIn>
        <SignedOut>
          <SignInButton />
          <SignUpButton />
        </SignedOut>
      </div>
    </header>
  );
};

export default Header;
