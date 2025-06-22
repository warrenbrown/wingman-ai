"use client";

import { useTokenUsage } from "@/hooks/useTokenUsage";
import { useUser } from "@clerk/nextjs";

const Account = () => {
  //  Retrieve token usage

  const { user } = useUser();

  const { usage, loading, error } = useTokenUsage(user?.id ?? "");

  if (loading) return <div>Loading usage...</div>;
  if (error) return <div>Error loading usage.</div>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Your Token Usage</h1>
      <ul>
        {usage?.map((entry: any) => (
          <li key={entry.id} className="mb-2">
            {new Date(entry.created_at).toLocaleString()} — {entry.total_tokens}{" "}
            tokens used
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Account;
