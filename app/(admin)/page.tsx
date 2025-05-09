import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10 bg-white m-10 rounded-md wi-full">
      <h1 className="text-4xl font-light">
        Welcome to <span className="text-[#f46494]">WingMan</span>
      </h1>
      <h2 className=" mt-2 mb-10">
        Your customisable AI chat agent that helps you manage your customer
        converstations
      </h2>
      <Link href={"/create-chatbot"}>
        <Button className="bg-[#f46494]">
          Lets get started by creating your first chatbot
        </Button>
      </Link>
    </main>
  );
}
