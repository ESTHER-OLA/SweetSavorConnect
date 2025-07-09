"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function useAdminAuth() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const userData = localStorage.getItem("adminUser");

    if (!token || !userData) {
      // If no token or user data, redirect to login
      router.push("/admin/login");
      setLoading(false);
      return;
    }

    try {
      // Try to parse user data from localStorage
      setUser(JSON.parse(userData));
      // Optionally: You could add a token expiry check here if you store expiry
    } catch (err) {
      console.error("Failed to parse adminUser:", err);
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
      router.push("/admin/login");
    }

    setLoading(false);
  }, [router]);

  return { user, loading };
}
