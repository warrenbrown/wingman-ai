import {
  SignedOut,
  SignInButton,
  SignUpButton,
  SignedIn,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import React from "react";
import Avatar from "./Avatar";

const Header = () => {
  return (
    <header className="flex justify-between bg-white shadow-sm text-gray-800 p-5">
      <Link className="flex items-center text-4xl font-thin gap-2" href={"/"}>
        <Avatar seed="Avery" />
        {/* <Avatar seed="PAPAFAM Support Agent" /> */}
        <div className="space-y-1">
          <h1 className="font-medium text-gray-500">WingMan</h1>
          <h2 className="text-sm">Your Customizable AI Chat Agent</h2>
        </div>
      </Link>
      <div className="flex items-center">
        <SignedIn>
          <UserButton showName />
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
