
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div className="h-screen bg-day-cream flex flex-col md:flex-row overflow-hidden">

      <Sidebar />

      <main className="w-full flex-1 min-w-0 min-h-0 p-4 md:p-10 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;
