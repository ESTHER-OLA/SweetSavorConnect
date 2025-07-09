"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { Bell, EllipsisVertical } from "lucide-react";
import { CiHome } from "react-icons/ci";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { sidebarItems } from "@/lib/sidebarItems";

const AppHeader = () => {
  const { user } = useAdminAuth();

  const pathname = usePathname();

  const findCurrentItem = (items, path) => {
    for (const item of items) {
      if (item.href && path.startsWith(item.href)) {
        return item;
      }

      if (item.children) {
        const child = item.children.find((child) =>
          path.startsWith(child.href)
        );
        if (child) return child;
      }
    }

    return null;
  };

  const currentItem = findCurrentItem(sidebarItems, pathname);

  const pageName = currentItem?.name || "Dashboard";
  const Icon = currentItem?.icon || CiHome;
  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 py-2 px-3">
        <div className="flex items-center justify-between h-16 w-full">
          <div className="flex items-center space-x-2 text-gray-600">
            <Icon className="h-5 w-5" />
            <span>{pageName}</span>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5" />
            </Button>
            <div className="flex items-center space-x-3 p-2 bg-[#F4F6F8] rounded-lg">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {" "}
                  {user?.name?.[0] || "User"}
                </span>
              </div>
              <div className="text-sm">
                <div className="font-medium text-gray-900">
                  {user?.name || "Admin"}
                </div>
                <div className="text-gray-500">Super Admin</div>
              </div>
              <EllipsisVertical className="w-8 h-8 text-gray-400" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default AppHeader;
