import { LineChart as LineChartIcon } from "lucide-react";
import React from "react";
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Line,
  LineChart,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { CustomTokenTooltip } from "./CustomTokenTooltip";

interface TokenUsageData {
  created_at: string;
  total_tokens: number;
}

export function TokenUsageChart({ data }: { data: TokenUsageData[] }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Token Usage</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="created_at"
              tick={{ fontSize: 12 }}
              tickFormatter={(value: string) =>
                new Date(value).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                })
              }
            />
            <YAxis />
            <Tooltip content={<CustomTokenTooltip />} />
            <CartesianGrid strokeDasharray="3 3" />
            <Line
              type="monotone"
              dataKey="total_tokens"
              stroke="#f472b6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export default TokenUsageChart;
