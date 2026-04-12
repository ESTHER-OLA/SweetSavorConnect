import {
  Users,
  FileText,
  CreditCard,
  Settings,
  AlertTriangle,
  LayoutDashboard,
} from "lucide-react";

export const sidebarItems = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Manage Officers",
    href: "/admin/dashboard/officers",
    icon: Users,
  },

  {
    name: "Events",
    icon: FileText,
    children: [
      { name: "Events", href: "/admin/dashboard/events" },
      { name: "Past Events", href: "/admin/dashboard/past-events" },
    ],
  },

  {
    name: "Events Registration",
    href: "/admin/dashboard/registrations",
    icon: CreditCard,
  },
  {
    name: "Quotes",
    href: "/admin/dashboard/quotes",
    icon: Settings,
  },
  {
    name: "Community Members",
    href: "/admin/dashboard/community",
    icon: AlertTriangle,
  },
];
