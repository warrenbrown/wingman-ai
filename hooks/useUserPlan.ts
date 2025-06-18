import { useQuery } from "@apollo/client";
import { GET_USER_BY_CLERK_ID } from "@/graphql/queries/queries";

export function useUserPlan(clerkUserId: string | undefined) {
  const { data, loading, error } = useQuery(GET_USER_BY_CLERK_ID, {
    skip: !clerkUserId,
    variables: { clerk_user_id: clerkUserId },
  });

  const userData = data?.users?.[0];
  const plan = userData?.plan;
  const chatbotLimit = plan?.chatbot_limit ?? 1;
  const planName = plan?.name ?? "Free";
  const subscriptionStatus = userData?.subscription?.status ?? "inactive";

  return {
    userId: clerkUserId,
    planName,
    chatbotLimit,
    subscriptionStatus,
    loading,
    error,
  };
}
