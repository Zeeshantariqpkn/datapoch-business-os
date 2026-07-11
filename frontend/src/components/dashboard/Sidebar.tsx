import {
  LayoutDashboard,
  WandSparkles,
  Briefcase,
  Globe,
  History,
  Settings,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: "Generator",
      path: "/generator",
      icon: <WandSparkles size={18} />,
    },
    {
      name: "Workspace",
      path: "/workspace",
      icon: <Briefcase size={18} />,
    },
    // {
    //   name: "Landing",
    //   path: "/",
    //   icon: <Globe size={18} />,
    // },
    {
      name: "History",
      path: "/history",
      icon: <History size={18} />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <Settings size={18} />,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-64 bg-zinc-950 border-r border-zinc-800 p-6">

      <h1 className="text-3xl font-bold text-blue-500 mb-10">
        Datapoch
      </h1>

      <div className="space-y-2">
        {menus.map((menu) => (
          <Link
            key={menu.path}
            to={menu.path}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
              location.pathname === menu.path
                ? "bg-blue-600 text-white"
                : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            {menu.icon}
            {menu.name}
          </Link>
        ))}
      </div>

    </aside>
  );
}