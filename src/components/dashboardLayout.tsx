"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  Calendar,
  ImageIcon,
  Star,
  Sparkles,
  Activity,
  PlusCircle,
  Filter,
} from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useAdminStats } from "@/hooks/useAdminStats";
import { AdminLineChart } from "@/components/AdminLineChart";
import { AdminUserTable } from "@/components/AdminUserTable";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAdminAuth();
  const {
    recentUsers,
    loginGraph,
    signupGraph,
    loading: statsLoading,
  } = useAdminStats();
  const router = useRouter();
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/admin/login");
    }
  }, [authLoading, user, router]);

  if (authLoading || statsLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <header>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back, {user?.name || "Admin"} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Here’s what’s happening across your platform today.
          </p>
        </header>

        {/* Stat Cards */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Officers",
                value: "8",
                hint: "BOT & Principal",
                icon: <Users />,
              },
              {
                title: "Upcoming Events",
                value: "3",
                hint: "In the next 30 days",
                icon: <Calendar />,
              },
              {
                title: "Community Members",
                value: "0",
                hint: "Approved and active",
                icon: <Users />,
              },
              {
                title: "Past Events",
                value: "12",
                hint: "Photo documented",
                icon: <ImageIcon />,
              },
            ].map(({ title, value, hint, icon }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 + i * 0.1 }}
              >
                <StatCard title={title} icon={icon} value={value} hint={hint} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Admin Tip */}
        <section>
          <Card className="border-l-4 border-ssc-orange shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-ssc-purple">
                <Star className="h-5 w-5" />
                Admin Tip
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 leading-relaxed">
                Regularly review community engagement, publish inspiring quotes,
                and update event records. All management tools are accessible
                via the sidebar.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Insights */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Recent Insights
            </h2>
            <span className="text-sm text-gray-500 flex items-center gap-1">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              Updated just now
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <MiniInsightCard
              title="New Registrations"
              value={recentUsers.length.toString()}
            />
            <MiniInsightCard title="Pending Approvals" value="2" />
            <MiniInsightCard title="Quotes Shared This Week" value="7" />
          </div>
        </section>

        {/* Admin Stats */}
        {/* Admin Stats */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Admin Activity
            </h2>
            <div className="flex gap-2 items-center">
              <Filter className="h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search email..."
                className="h-9 w-60"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <AdminLineChart loginData={loginGraph} signupData={signupGraph} />

            {recentUsers.length > 0 ? (
              <AdminUserTable
                users={recentUsers.filter((u) =>
                  u.email.toLowerCase().includes(search.toLowerCase())
                )}
              />
            ) : (
              <Card>
                <CardContent className="text-center py-6 text-gray-500">
                  No login history available.
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid gap-6 lg:grid-cols-2">
          <Card className="hover:shadow-lg transition-all border">
            <CardHeader className="flex items-center gap-2 text-ssc-purple">
              <Activity className="h-5 w-5" />
              <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                No recent activity to display. You’ll see event updates, system
                logs, and member actions here.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all border">
            <CardHeader className="flex items-center gap-2 text-ssc-purple">
              <PlusCircle className="h-5 w-5" />
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-2">
                <li>Create a new event</li>
                <li>Upload recent photos</li>
                <li>Approve new members</li>
                <li>Post quote of the day</li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}

function StatCard({
  title,
  icon,
  value,
  hint,
}: {
  title: string;
  icon: React.ReactNode;
  value: string;
  hint: string;
}) {
  return (
    <Card className="bg-white border border-gray-100 hover:shadow-md transition-all">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">
          {title}
        </CardTitle>
        <div className="text-ssc-purple">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <p className="text-xs text-gray-500">{hint}</p>
      </CardContent>
    </Card>
  );
}

function MiniInsightCard({ title, value }: { title: string; value: string }) {
  return (
    <Card className="border border-gray-200 bg-white hover:shadow-md transition-all">
      <CardContent className="py-4">
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-xl font-bold text-ssc-purple">{value}</p>
      </CardContent>
    </Card>
  );
}
