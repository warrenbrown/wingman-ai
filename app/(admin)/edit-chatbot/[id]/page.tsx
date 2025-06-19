"use client";
import Loading from "@/app/(admin)/loading";
import Avatar from "@/components/Avatar";
import CustomCard from "@/components/CustomCard";
import UpgradeModal from "@/components/UpgradeModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BASE_URL } from "@/graphql/appolloClient";
import {
  CREATE_CHATBOT_CHARACTERISTIC,
  DELETE_CHATBOT,
  UPDATE_CHATBOT,
} from "@/graphql/mutations/mutations";
import { GET_CHATBOT_BY_ID } from "@/graphql/queries/queries";
import { useCharacteristicLimitGuard } from "@/hooks/useCharcteristicLimitGuard";
import { GetChatBotByIdResponse, GetChatBotByIdVariables } from "@/types/types";
import { useMutation, useQuery } from "@apollo/client";
import { useUser } from "@clerk/nextjs";
import { Copy } from "lucide-react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { FormEvent, use, useEffect, useState } from "react";
import { toast } from "sonner";

const EditChatbot = ({ params }: { params: Promise<{ id: string }> }) => {
  const [url, setUrl] = useState("");
  const router = useRouter();
  const { user } = useUser();
  const [chatbotName, setChatbotName] = useState("");
  const [deleteChatbot] = useMutation(DELETE_CHATBOT);
  const { id } = use(params);
  const [newCharacteristic, setNewCharacteristic] = useState("");
  const [showUpgrade, setShowUpgrade] = useState(false);

  const [updateChatbot] = useMutation(UPDATE_CHATBOT, {
    variables: {
      id,
      clerk_user_id: user?.id,
      name: chatbotName,
      created_at: new Date().toISOString(),
    },
    refetchQueries: ["GetChatBotById"],
  });

  const { data, loading } = useQuery<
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

  const { limitReached, planName, characteristicLimit } =
    useCharacteristicLimitGuard(
      user?.id,
      data?.chatbots?.chatbot_characteristics.length ?? 0
    );

  console.log(characteristicLimit);

  const handlCreateCharacteristic = async (e: FormEvent) => {
    e.preventDefault();
    if (limitReached) {
      setShowUpgrade(true);
      return;
    }

    try {
      await createChatbotCharacteristic();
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

  const handleUpdateChatbot = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      const promise = updateChatbot();
      setChatbotName("");
      toast.promise(promise, {
        loading: "Updating....",
        success: "Chatbot successfully updated!",
        error: "Failed to update chatbot!",
      });
    } catch (error) {
      console.error(error);
      console.log(error);
    }
  };

  const handleDelete = async (id: string) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete chatbot?"
    );
    if (!isConfirmed) return;

    try {
      const promise = deleteChatbot({ variables: { id } });
      toast.promise(promise, {
        loading: "Deleting...",
        success: "Chatbot successfully deleted!",
        error: "Failed to delete chatbot",
      });
      router.push(`/create-chatbot`);
    } catch (error) {
      console.error("Failed to Delete Chatbot", error);
    }
  };

  if (loading) return <Loading />;
  if (!data?.chatbots) return redirect("/view-chatbots");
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
        <Link href={"/view-chatbots"} className="absolute top-2 left-2 ">
          View your ChatBots
        </Link>
        <Button
          className="absolute top-2 right-2 h-8 w-2"
          variant={"destructive"}
          onClick={() => handleDelete(id)}
        >
          X
        </Button>
        <div className="flex space-x-4">
          <Avatar seed={chatbotName} />
          <form
            onSubmit={handleUpdateChatbot}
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
          Heres what your AI knows
        </h2>
        <p className="">
          Your chatbot is eqpuipped with the following information to assit you
          in your conversations with your customers & users
        </p>
        <div className="flex space-x-4 flex-col bg-gray-200 rounded-md mt-5 md:p-5">
          <form
            onSubmit={handlCreateCharacteristic}
            className="flex flex-1 space-x-2 items-center mb-5"
          >
            <Input
              value={newCharacteristic}
              type="text"
              placeholder="Example: If customer asks for prices, provide pricing page: www.example.com/pricing"
              onChange={(e) => setNewCharacteristic(e.target.value)}
              className="  border-2 border-gray-300"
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
      {showUpgrade && (
        <UpgradeModal
          onClose={() => setShowUpgrade(false)}
          message={`Your (${planName}) plan allows ${characteristicLimit} characteristics.`}
        />
      )}
    </div>
  );
};

export default EditChatbot;
