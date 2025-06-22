import {
  CREATE_CHATBOT,
  DELETE_CHATBOT,
  UPDATE_CHATBOT,
} from "@/graphql/mutations/mutations";
import { useMutation } from "@apollo/client";
import { toast } from "sonner";

export const useCreateNewChatbot = () => {
  const [createChatbot, result] = useMutation(CREATE_CHATBOT);

  const create = (clerk_user_id: string, name: string) =>
    createChatbot({
      variables: {
        clerk_user_id,
        name,
        createdAt: new Date().toISOString(),
      },
    });

  console.log(result);

  return { create, ...result };
};

export const useDeleteChatbot = () => {
  const [deleteChatbot] = useMutation(DELETE_CHATBOT);

  const remove = (id: string) => {
    console.log("PARAMETER", id);
    const promise = deleteChatbot({ variables: { id } });
    toast.promise(promise, {
      loading: "Deleting...",
      success: "Chatbot successfully deleted!",
      error: "Failed to delete chatbot",
    });
    return promise;
  };

  return { remove };
};

export const useUpdateChatbot = () => {
  const [updateChatbot] = useMutation(UPDATE_CHATBOT);
  const update = (id: string, clerk_user_id: string, name: string) => {
    const promise = updateChatbot({
      variables: {
        id,
        clerk_user_id,
        name,
        created_at: new Date().toISOString(),
      },
      refetchQueries: ["GetChatBotById"],
    });
    toast.promise(promise, {
      loading: "Updating....",
      success: "Chatbot updated",
      error: "failed to update chatbot",
    });
    return promise;
  };
  return { update };
};

// const [updateChatbot] = useMutation(UPDATE_CHATBOT, {
//     variables: {
//       id,
//       clerk_user_id: user?.id,
//       name: chatbotName,
//       created_at: new Date().toISOString(),
//     },
//     refetchQueries: ["GetChatBotById"],
//   });
