"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowDownToLine } from "lucide-react";
import { DatePickerWithRange } from "@/components/ui/date-picker-with-range";
import axios from "axios";

type AdminUser = {
  name: string;
  email: string;
  signupDate: string;
  lastLogin: string;
  location?: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<AdminUser[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("signupDate");
  const [date, setDate] = useState<
    { from: Date | null; to: Date | null } | undefined
  >();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const res = await axios.get(
          process.env.NEXT_PUBLIC_DASHBOARD_STATS_ENDPOINT!,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUsers(res.data.recentUsers);
      } catch (err) {
        console.error("Error fetching admin users:", err);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const sorted = [...users];

    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "signupDate") {
      sorted.sort(
        (a, b) =>
          new Date(b.signupDate).getTime() - new Date(a.signupDate).getTime()
      );
    }

    let filtered = sorted.filter((u) =>
      u.email.toLowerCase().includes(search.toLowerCase())
    );

    if (date?.from && date?.to) {
      const fromTime = date.from.getTime();
      const toTime = date.to.getTime();
      filtered = filtered.filter((u) => {
        const signupTime = new Date(u.signupDate).getTime();
        return signupTime >= fromTime && signupTime <= toTime;
      });
    }

    setFilteredUsers(filtered);
  }, [users, search, sortBy, date]);

  const handleSearch = (term: string) => {
    setSearch(term);
    const results = users.filter((u) =>
      u.email.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredUsers(results);
  };

  const exportToCSV = () => {
    const csvContent = [
      ["Name", "Email", "Signup Date", "Last Login", "Location"],
      ...filteredUsers.map((u) => [
        u.name,
        u.email,
        new Date(u.signupDate).toLocaleDateString(),
        new Date(u.lastLogin).toLocaleString(),
        u.location || "Unknown",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "all_admin_users.csv";
    link.click();
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <Card className="max-w-7xl mx-auto border border-gray-200 shadow-sm">
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-xl font-semibold text-gray-800">
            All Admin Users
          </CardTitle>
          <div className="flex flex-wrap items-center gap-3">
            <Input
              placeholder="Search by email..."
              className="h-9 w-64"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <DatePickerWithRange date={date} setDate={setDate} />
            <Button variant="outline" size="sm" onClick={exportToCSV}>
              <ArrowDownToLine className="mr-2 h-4 w-4" /> Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[60vh]">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead
                    className="cursor-pointer"
                    onClick={() => setSortBy("name")}
                  >
                    Name
                  </TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead
                    className="cursor-pointer"
                    onClick={() => setSortBy("signupDate")}
                  >
                    Signup Date
                  </TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead>Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((u, i) => (
                  <TableRow key={i} className="hover:bg-muted/20">
                    <TableCell>{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>
                      {u.signupDate
                        ? new Date(u.signupDate).toLocaleDateString()
                        : "N/A"}
                    </TableCell>
                    <TableCell>
                      {u.lastLogin
                        ? new Date(u.lastLogin).toLocaleString()
                        : "N/A"}
                    </TableCell>
                    <TableCell>{u.location || "Unknown"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
