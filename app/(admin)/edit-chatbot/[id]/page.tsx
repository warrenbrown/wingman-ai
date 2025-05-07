"use client";
import Avatar from "@/app/components/Avatar";
import Loading from "@/app/(admin)/loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BASE_URL } from "@/graphql/appolloClient";
import { GET_CHATBOT_BY_ID } from "@/graphql/queries/queries";
import {
  ChatbotCharacteristics,
  GetChatBotByIdResponse,
  GetChatBotByIdVariables,
} from "@/types/types";
import { useMutation, useQuery } from "@apollo/client";
import { useUser } from "@clerk/nextjs";
import { Copy } from "lucide-react";
import Link from "next/link";
import React, { FormEvent, use, useEffect, useState } from "react";
import { toast } from "sonner";
import CustomCard from "@/components/CustomCard";
import { CREATE_CHATBOT_CHARACTERISTIC } from "@/graphql/mutations/mutations";

interface EditChatbotProps {
  // params: { Promise id: string };
}

const EditChatbot = ({ params }: { params: Promise<{ id: string }> }) => {
  const [url, setUrl] = useState("");
  const [chatbotName, setChatbotName] = useState("");
  const { id } = use(params);
  const [newCharacteristic, setNewCharacteristic] = useState("");
  const { data, loading, error } = useQuery<
    GetChatBotByIdResponse,
    GetChatBotByIdVariables
  >(GET_CHATBOT_BY_ID, {
    variables: {
      id,
    },
  });

  const [createChatbotCharacteristic] = useMutation(
    CREATE_CHATBOT_CHARACTERISTIC,
    {
      variables: {
        chatbot_id: id,
        content: newCharacteristic,
        createdAt: new Date().toISOString(),
      },
      refetchQueries: ["GetChatBotById"],
    }
  );

  const handlCreateCharacteristic = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const data = await createChatbotCharacteristic();
      setNewCharacteristic("");
      toast.success("Characteristic created");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create characteristic");
    }
  };

  useEffect(() => {
    if (data) {
      setChatbotName(data.chatbots.name);
    }
  }, [data]);

  useEffect(() => {
    const url = `${BASE_URL}/chatbot/${id}`;

    setUrl(url);
  }, [id]);

  const handleDelete = () => {
    console.log("Delete Item");
  };

  if (loading) return <Loading />;

  return (
    <div className="px-0 md:p-10">
      <div className="md:sticky md:top-0 z-50 sm:max-w-sm ml-auto space-y2 md:border p-5 rounded-b-lg md:rounded-lg bg-[#f46494]">
        <h2 className="text-white text-sm font-bold">Link to Chat</h2>
        <p className="text-sm italic text-white">
          Share this link with your customers to start conversations with your
          chatbot
        </p>
        <div className="flex gap-2 justify-between">
          <Link href={url} className="w-full cursor-pointer hover:opacity-50">
            <Input value={url} readOnly className="cursor-pointer bg-white" />
          </Link>
          <Button
            className="px-3"
            size={"sm"}
            onClick={() => {
              navigator.clipboard.writeText(url);
              toast.success("Link copied to clipboard");
            }}
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <section className="relative mt-5 bg-white p-5 md:p-10 rounded-lg">
        <Button
          className="absolute top-2 right-2 h-8 w-2"
          variant={"destructive"}
          onClick={handleDelete}
        >
          X
        </Button>
        <div className="flex space-x-4">
          <Avatar seed={chatbotName} />
          <form
            // onSubmit={handleUpdateChatbot}
            className="flex flex-1 space-x-2 items-center"
          >
            <Input
              value={chatbotName}
              onChange={(e) => setChatbotName(e.target.value)}
              placeholder={chatbotName}
              className="w-full border-none bg-transparent text-xl font-bold"
              required
            />
            <Button type="submit" disabled={!chatbotName}>
              Update
            </Button>
          </form>
        </div>
        <h2 className="text-xl font-semibold mt-10">
          Here's what your AI knows
        </h2>
        <p className="">
          Your chatbot is eqpuipped with the following information to assit you
          in your conversations with your customers & users
        </p>
        <div className="flex space-x-4 flex-col">
          <form
            onSubmit={handlCreateCharacteristic}
            className="flex flex-1 space-x-2 items-center"
          >
            <Input
              value={newCharacteristic}
              type="text"
              placeholder="Example: If customer asks for prices, provide pricing page: www.example.com/pricing"
              onChange={(e) => setNewCharacteristic(e.target.value)}
            />
            <Button type="submit" disabled={!newCharacteristic}>
              Add
            </Button>
          </form>
          <ul className="flex flex-wrap-reverse gap-5">
            {data?.chatbots &&
              data.chatbots.chatbot_characteristics.map((item) => (
                <CustomCard key={item.id} characteristic={item} />
              ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default EditChatbot;
