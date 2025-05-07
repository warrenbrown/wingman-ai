import { REMOVE_CHARACTERISTIC } from "@/graphql/mutations/mutations";
import { ChatbotCharacteristics } from "@/types/types";
import { useMutation } from "@apollo/client";
import { OctagonX } from "lucide-react";
import React from "react";
import { toast } from "sonner";

interface CustomCardProps {
  characteristic: ChatbotCharacteristics;
}

const CustomCard = ({ characteristic }: CustomCardProps) => {
  const [removeCharacteristic] = useMutation(REMOVE_CHARACTERISTIC, {
    refetchQueries: ["GetChatBotById"],
  });
  const handleRemoveCharacteristic = async (id: number) => {
    try {
      await removeCharacteristic({
        variables: {
          id,
        },
      });
    } catch (error) {
      console.error("error deleting record", error);
    }
  };
  return (
    <li className="relative p-10 bg-white border rounded-md">
      {characteristic.content}
      <OctagonX
        onClick={() => {
          const promise = handleRemoveCharacteristic(characteristic.id);
          toast.promise(promise, {
            loading: "Removing...",
            success: "Characteristic removed",
            error: "Failed to remove characteristic",
          });
        }}
        className="h-6 w-6 fill-red-500 text-white  absolute top-1 right-1 cursor-pointer hover:opacity-50"
      />
    </li>
  );
};

export default CustomCard;
