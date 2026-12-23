
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ListChecks,
  ChartNoAxesColumn,
  Trophy,
  Settings,
  Sprout,
} from "lucide-react";

const menuItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "My Habits", path: "/habits", icon: ListChecks },
  { name: "Progress", path: "/progress", icon: ChartNoAxesColumn },
  { name: "Achievements", path: "/achievements", icon: Trophy },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="w-full md:w-64 md:min-h-screen md:h-screen shrink-0 bg-day-navy text-white p-4 md:p-6 flex flex-col">

      <div className="flex items-center gap-3 mb-5 md:mb-12">
        <div className="bg-day-coral p-2 rounded-xl">
          <Sprout size={25} />
        </div>

        <h1 className="text-2xl font-bold tracking-wide">
          DAYMARK
        </h1>
      </div>

      <p className="hidden md:block text-xs text-slate-400 mb-4 tracking-widest">
        WORKSPACE
      </p>

      <nav className="flex flex-row md:flex-col gap-2 md:gap-3 overflow-x-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-xl transition-all text-sm md:text-base ${
                  isActive
                    ? "bg-day-coral text-white"
                    : "text-slate-300 hover:bg-slate-700"
                }`
              }
            >
              <Icon size={19} />
              <span className="font-medium whitespace-nowrap">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </nav>

      <div className="hidden md:block mt-auto bg-slate-700/60 rounded-2xl p-4">
        <p className="text-sm font-semibold">
          Keep going!
        </p>

        <p className="text-xs text-slate-300 mt-2">
          Small habits create big changes.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
