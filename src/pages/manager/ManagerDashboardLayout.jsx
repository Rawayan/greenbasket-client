
import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Menu,
  Store,
  ShieldCheck,
} from "../../components/ui/icons";

import { useAuth } from "../../contexts/AuthContext";
import ManagerSidebar from "../../components/manager/ManagerSidebar";

const ManagerDashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-transparent lg:flex">
      <ManagerSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--gb-border)] bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm font-bold text-gray-900">
                Store Management
              </p>
              <p className="hidden text-xs text-gray-500 sm:block">
                Manage your GreenBasket store
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 sm:inline-flex">
              <ShieldCheck size={15} />
              Store Manager
            </span>

            <div className="flex items-center gap-2 border-l border-gray-100 pl-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || "Manager"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user?.name?.charAt(0)?.toUpperCase() || "M"
                )}
              </div>

              <div className="hidden sm:block">
                <p className="max-w-36 truncate text-sm font-semibold text-gray-800">
                  {user?.name || "Store Manager"}
                </p>
                <p className="text-xs text-gray-500">Manager account</p>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ManagerDashboardLayout;
