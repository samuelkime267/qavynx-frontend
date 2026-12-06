import { Settings } from "lucide-react";
import { LuLayoutDashboard } from "react-icons/lu";
import { GiReceiveMoney } from "react-icons/gi";
import { FaChartPie, FaPiggyBank } from "react-icons/fa6";

export const sidebarData = [
  {
    name: "Dashboard",
    link: "/dashboard",
    Icon: LuLayoutDashboard,
    isLocked: false,
  },
  {
    name: "Transactions",
    link: "/transactions",
    Icon: GiReceiveMoney,
    isLocked: false,
  },
  {
    name: "Analytics",
    link: "/analytics",
    Icon: FaChartPie,
    isLocked: false,
  },
  {
    name: "Budget",
    link: "/budget",
    Icon: FaPiggyBank,
    isLocked: false,
  },
];

export const subSidebarData = [
  {
    name: "Account",
    link: "/account",
    Icon: Settings,
  },
];

export const hideNavRoutes = ["/auth/login", "/auth/register"];
