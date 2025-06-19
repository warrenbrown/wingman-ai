import { useUserPlan } from "./useUserPlan";

export function useCharacteristicLimitGuard(
  clerkUserId: string | undefined,
  currentCharacteristicCount: number
) {
  const { characteristicLimit, planName } = useUserPlan(clerkUserId);

  const limitReached = currentCharacteristicCount >= characteristicLimit;

  return {
    planName,
    characteristicLimit,
    limitReached,
  };
}
