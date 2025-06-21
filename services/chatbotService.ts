import { CREATE_CHATBOT } from "@/graphql/mutations/mutations";
import { useMutation } from "@apollo/client";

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
