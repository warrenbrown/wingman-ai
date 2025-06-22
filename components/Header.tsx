"use client";
import { useUserPlan } from "@/hooks/useUserPlan";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import Avatar from "./Avatar";
import { Badge } from "./ui/badge";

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
            <UserButton
              appearance={{
                elements: {
                  userButtonPopoverFooter: "hidden", // optionally hide default links
                },
              }}
              userProfileMode="navigation"
              userProfileUrl="/account"
            />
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
