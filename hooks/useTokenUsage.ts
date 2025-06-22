import { GET_TOKEN_USAGE } from "@/graphql/queries/queries";
import { GetTokenUsageByUserResponse } from "@/types/types";
import { useQuery } from "@apollo/client";

export const useTokenUsage = (clerkUserId: string) => {
  const { data, loading, error } = useQuery<GetTokenUsageByUserResponse>(
    GET_TOKEN_USAGE,
    {
      variables: { clerk_user_id: clerkUserId },
    }
  );

  return {
    usage: data?.tokenUsageByUser,
    loading,
    error,
  };
};
