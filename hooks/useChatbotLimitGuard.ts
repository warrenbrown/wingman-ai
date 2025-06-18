import { useUserPlan } from "./useUserPlan";

export function useChatbotLimitGuard(
  clerkUserId: string | undefined,
  currentCount: number
) {
  const { chatbotLimit, planName, subscriptionStatus, loading, error } =
    useUserPlan(clerkUserId);

  const limitReached = currentCount >= chatbotLimit;

  return {
    planName,
    chatbotLimit,
    subscriptionStatus,
    limitReached,
    loading,
    error,
  };
}
