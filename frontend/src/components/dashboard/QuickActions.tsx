import {
  FilePlus,
  Globe,
  Megaphone,
  History,
  Settings,
  LayoutDashboard,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function QuickActions() {

  const navigate = useNavigate();

  const actions = [
    {
      title: "Generate Business",
      icon: <FilePlus size={20} />,
      color: "bg-blue-600 hover:bg-blue-700",
      path: "/generator",
    },
    {
      title: "AI Workspace",
      icon: <Globe size={20} />,
      color: "bg-green-600 hover:bg-green-700",
      path: "/workspace",
    },
    {
      title: "Marketing",
      icon: <Megaphone size={20} />,
      color: "bg-purple-600 hover:bg-purple-700",
      path: "/workspace",
    },
    {
      title: "History",
      icon: <History size={20} />,
      color: "bg-orange-600 hover:bg-orange-700",
      path: "/history",
    },
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      color: "bg-cyan-600 hover:bg-cyan-700",
      path: "/dashboard",
    },
    {
      title: "Settings",
      icon: <Settings size={20} />,
      color: "bg-pink-600 hover:bg-pink-700",
      path: "/settings",
    },
  ];

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <h2 className="mb-6 text-2xl font-bold">
        ⚡ Quick Actions
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {actions.map((action) => (

          <button
            key={action.title}
            onClick={() => navigate(action.path)}
            className={`${action.color} flex items-center gap-3 rounded-xl p-5 text-left transition-transform hover:scale-105`}
          >
            {action.icon}

            <span className="font-semibold">
              {action.title}
            </span>

          </button>

        ))}

      </div>

    </div>
  );
}