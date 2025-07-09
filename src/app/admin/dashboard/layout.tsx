import React, { ReactNode } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppHeader from "@/components/AppHeader";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen min-w-full">
        <AppSidebar />
        <main className="flex-1">
          <div className="block md:hidden">
            <SidebarTrigger />
          </div>
          <AppHeader />
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
