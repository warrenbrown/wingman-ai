export const useTrialStatus = (trialExpiresAt: string | null) => {
  if (!trialExpiresAt) return { isTrial: false, daysLeft: 0 };

  const expiry = new Date(trialExpiresAt).getTime();
  const now = Date.now();
  const diff = Math.max(0, expiry - now);
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return { isTrial: true, daysLeft };
};
