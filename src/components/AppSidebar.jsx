"use client";

import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { sidebarItems } from "@/lib/sidebarItems";
import { LogOut, ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const [openGroup, setOpenGroup] = useState(null);
  const pathname = usePathname();

  const handleToggle = (name) => {
    setOpenGroup((prev) => (prev === name ? null : name));
  };

  const handleLogout = () => {
    sessionStorage.removeItem("username");
    window.location.href = "/admin/login";
  };
  return (
    <Sidebar className="h-screen">
      <SidebarContent className="bg-slate-900 h-full">
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center space-x-2 mt-3">
            <div className="">
              <Image
                src="/ssc-logo.jpg"
                alt="logo"
                width={30}
                height={30}
                className="h-auto"
              />
            </div>
            <span className="text-white font-bold text-lg">
              Sweet Savor Connect
            </span>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="mt-10 px-4">
              {sidebarItems.map((item) => {
                const isOpen = openGroup === item.name;

                // Check for active child
                const isChildActive =
                  item.children &&
                  item.children.some((child) =>
                    pathname.startsWith(child.href),
                  );

                const isActive = pathname === item.href || isChildActive;

                if (item.children) {
                  return (
                    <div key={item.name}>
                      <SidebarMenuItem>
                        <button
                          onClick={() => handleToggle(item.name)}
                          className={`flex items-center w-full space-x-3 px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
                            isActive
                              ? "bg-slate-800 text-white"
                              : "text-slate-400 hover:bg-slate-800 hover:text-white"
                          }`}
                        >
                          <item.icon className="w-4 h-4" />
                          <span className="flex-1 text-left">{item.name}</span>
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </SidebarMenuItem>

                      {isOpen &&
                        item.children.map((child) => {
                          const isChildSelected = pathname === child.href;

                          return (
                            <SidebarMenuItem
                              key={child.name}
                              className={`ml-6 text-sm font-medium transition-colors rounded-lg ${
                                isChildSelected
                                  ? "bg-slate-800 text-white"
                                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
                              }`}
                            >
                              <SidebarMenuButton asChild>
                                <Link href={child.href}>
                                  <span>{child.name}</span>
                                </Link>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          );
                        })}
                    </div>
                  );
                }

                // Items without children
                return (
                  <SidebarMenuItem
                    key={item.name}
                    className={`text-sm font-medium transition-colors rounded-lg ${
                      pathname === item.href
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <SidebarMenuButton asChild>
                      <Link href={item.href}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="border-t mt-25 border-slate-800 flex flex-col items-center justify-center gap-10">
          <div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-3 py-2 text-sm font-medium text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors w-full"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>

          <div className="flex items-center flex-col">
            <h3 className="text-xs text-slate-500 mb-3">POWERED BY</h3>
            <div className="">
              <Image
                src="/logo-light.png"
                alt="ssc-ngo"
                width={150}
                height={150}
                className=""
              />
            </div>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
