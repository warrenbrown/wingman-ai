"use client";

import TokenUsageChart from "@/components/TokenUsageChart";
import { useTokenUsage } from "@/hooks/useTokenUsage";
import { useUser } from "@clerk/nextjs";

const Account = () => {
  //  Retrieve token usage

  const { user } = useUser();

  const { usage, loading, error } = useTokenUsage(user?.id ?? "");

  if (loading) return <div>Loading usage...</div>;
  if (error) return <div>Error loading usage.</div>;

  return (
    <div className="w-full">
      <h1 className="text-xl font-bold mb-4">Your Token Usage</h1>
      <TokenUsageChart data={usage!} />{" "}
    </div>
  );
};

export default Account;
