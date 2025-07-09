"use client";
import { useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowDownToLine, ExternalLink, SortAsc, SortDesc } from "lucide-react";
import Link from "next/link";

type AdminUser = {
  name: string;
  email: string;
  signupDate: string;
  lastLogin: string;
  location?: string;
};

export function AdminUserTable({ users }: { users: AdminUser[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<"name" | "signupDate">("signupDate");
  const [sortAsc, setSortAsc] = useState(true);
  const itemsPerPage = 5;

  const sortedUsers = [...users].sort((a, b) => {
    if (sortKey === "signupDate") {
      const aDate = new Date(a.signupDate).getTime();
      const bDate = new Date(b.signupDate).getTime();
      return sortAsc ? aDate - bDate : bDate - aDate;
    } else {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      return sortAsc ? aName.localeCompare(bName) : bName.localeCompare(aName);
    }
  });

  // const sortedUsers = [...users].sort((a, b) => {
  //   const aVal = a[sortKey];
  //   const bVal = b[sortKey];
  //   const aDate = sortKey.includes("Date")
  //     ? new Date(aVal)
  //     : aVal.toLowerCase();
  //   const bDate = sortKey.includes("Date")
  //     ? new Date(bVal)
  //     : bVal.toLowerCase();

  //   if (aDate < bDate) return sortAsc ? -1 : 1;
  //   if (aDate > bDate) return sortAsc ? 1 : -1;
  //   return 0;
  // });

  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // const paginatedUsers = users.slice(
  //   (currentPage - 1) * itemsPerPage,
  //   currentPage * itemsPerPage
  // );

  const totalPages = Math.ceil(users.length / itemsPerPage);

  const exportToCSV = () => {
    const csvContent = [
      ["Name", "Email", "Signup Date", "Last Login", "Location"],
      ...users.map((u) => [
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
    link.download = "admin_users.csv";
    link.click();
  };

  const toggleSort = (key: "name" | "signupDate") => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <Card className="shadow-sm border border-gray-200 dark:border-gray-700">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">
          Recent Admin Users
        </CardTitle>
        <Button size="sm" variant="outline" onClick={exportToCSV}>
          <ArrowDownToLine className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
        <Link href="/admin/users">
          <Button
            size="sm"
            variant="ghost"
            className="text-ssc-purple hover:underline"
          >
            View All <ExternalLink className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="w-full">
          <Table className="text-sm">
            <TableHeader className="bg-muted/50 dark:bg-muted">
              <TableRow>
                <TableHead
                  className="cursor-pointer"
                  onClick={() => toggleSort("name")}
                >
                  Name{" "}
                  {sortKey === "name" ? (
                    sortAsc ? (
                      <SortAsc />
                    ) : (
                      <SortDesc />
                    )
                  ) : null}
                </TableHead>
                <TableHead>Email</TableHead>
                <TableHead
                  className="cursor-pointer"
                  onClick={() => toggleSort("signupDate")}
                >
                  Signup Date{" "}
                  {sortKey === "signupDate" ? (
                    sortAsc ? (
                      <SortAsc />
                    ) : (
                      <SortDesc />
                    )
                  ) : null}
                </TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Location</TableHead>
                {/* <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Signup Date</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Location</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedUsers.map((u, i) => (
                <TableRow key={i} className="hover:bg-muted/20">
                  <TableCell>{u.name}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">
                    {u.email}
                  </TableCell>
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

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t bg-muted/20 dark:border-gray-700">
          <Button
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </Button>
          <span className="text-xs text-gray-600 dark:text-gray-300">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
