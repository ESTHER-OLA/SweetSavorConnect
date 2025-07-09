// hooks/useAdminStats.ts
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type AdminUser = {
  name: string;
  email: string;
  signupDate: string;
  lastLogin: string;
  location: string;
};

type GraphPoint = {
  date: string;
  signups?: number;
  logins?: number;
};

export function useAdminStats() {
  const [data, setData] = useState<{
    signupGraph: GraphPoint[];
    loginGraph: GraphPoint[];
    recentUsers: AdminUser[];
    totalAdmins: number;
  }>({
    signupGraph: [],
    loginGraph: [],
    recentUsers: [],
    totalAdmins: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("📌 useAdminStats effect triggered");

    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        console.log("📌 token:", token);
        if (!token) return;

        const res = await axios.get(
          process.env.NEXT_PUBLIC_DASHBOARD_STATS_ENDPOINT!,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log("🧪 Admin Stats Response:", res.data);
        setData(res.data);
      } catch (error) {
        console.error("❌ Failed to fetch admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { ...data, loading };
}
