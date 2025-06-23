"use client";

import { TooltipProps } from "recharts";
import { format } from "date-fns";

export const CustomTokenTooltip = ({
  active,
  payload,
  label,
}: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    const formattedDate = format(new Date(label), "PPpp"); // example: "Jun 22, 2025 at 2:49 PM"
    const totalTokens = payload[0].value;

    return (
      <div className="rounded bg-white p-2 shadow">
        <p className="text-sm text-gray-500">{formattedDate}</p>
        <p className="text-sm font-semibold text-pink-600">
          Total Tokens: {(totalTokens ?? 0).toLocaleString()}
        </p>
      </div>
    );
  }

  return null;
};
