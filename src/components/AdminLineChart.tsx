"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useState } from "react";
import { DatePickerWithRange } from "@/components/ui/date-picker-with-range";

type DateRange = {
  from: Date | null;
  to: Date | null;
};

type ActivityPoint = {
  date: string; // or Date if it's a Date object
  logins?: number;
  signups?: number;
};

export function AdminLineChart({
  loginData,
  signupData,
}: {
  loginData: ActivityPoint[];
  signupData: ActivityPoint[];
}) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  const mergedData = loginData.map((loginPoint, index) => ({
    date: loginPoint.date,
    logins: loginPoint.logins,
    signups: signupData[index]?.signups || 0,
  }));

  const filteredData =
    dateRange?.from && dateRange?.to
      ? mergedData.filter((item) => {
          const d = new Date(item.date);
          return d >= dateRange.from! && d <= dateRange.to!;
        })
      : mergedData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Card className="border border-gray-200 shadow-sm dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">
            Admin Activity Trends
          </CardTitle>
          <DatePickerWithRange date={dateRange} setDate={setDateRange} />
        </CardHeader>
        <CardContent className="h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={filteredData}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  borderColor: "#ddd",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                }}
              />
              <Legend verticalAlign="top" />
              <Line
                type="monotone"
                dataKey="logins"
                stroke="#4f46e5"
                strokeWidth={2}
                name="Logins"
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="signups"
                stroke="#f59e0b"
                strokeWidth={2}
                name="Signups"
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
}
