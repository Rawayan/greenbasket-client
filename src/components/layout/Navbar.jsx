import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  ShoppingBasket,
  ShoppingCart,
  UserRound,
  LogIn,
  LogOut,
  LayoutDashboard,
  ChevronDown,
  Leaf,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";

const getDashboardPath = (role) => {
  switch (role) {
    case "admin":
      return "/admin";

    case "manager":
      return "/manager";

    case "customer":
      return "/account";

    default:
      return "/";
  }
};

const getDashboardLabel = (role) => {
  switch (role) {
    case "admin":
      return "Admin Dashboard";

    case "manager":
      return "Manager Dashboard";

    case "customer":
      return "My Account";

    default:
      return "Dashboard";
  }
};

const navLinkClass = ({ isActive }) =>
  [
    "text-sm font-semibold transition-colors",
    isActive
      ? "text-brand-700"
      : "text-gray-600 hover:text-brand-700",
  ].join(" ");

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
      closeMenus();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const dashboardPath = getDashboardPath(user?.role);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5"
          aria-label="GreenBasket home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
            <ShoppingBasket size={25} />
          </span>

          <span>
            <span className="block text-xl font-extrabold tracking-tight text-brand-900">
              GreenBasket
            </span>

            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500 sm:block">
              Fresh & Natural
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          <NavLink
            to="/"
            end
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={navLinkClass}
          >
            Shop
          </NavLink>

          {isAuthenticated && user?.role === "customer" && (
            <NavLink
              to="/orders"
              className={navLinkClass}
            >
              My Orders
            </NavLink>
          )}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated && user?.role === "customer" && (
            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition hover:bg-brand-50 hover:text-brand-700"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={21} />
            </Link>
          )}

          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-700 transition hover:text-brand-700"
              >
                Login
              </Link>

              <Link to="/register">
                <Button size="md">
                  Get Started
                </Button>
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 transition hover:border-brand-200 hover:bg-brand-50"
                aria-expanded={accountOpen}
                aria-haspopup="true"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                  <UserRound size={17} />
                </span>

                <span className="max-w-28 truncate text-sm font-semibold text-gray-800">
                  {user?.name || "My Account"}
                </span>

                <ChevronDown size={16} />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-3 w-60 overflow-hidden rounded-2xl border border-gray-100 bg-white py-2 shadow-xl">
                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="truncate text-sm font-bold text-gray-900">
                      {user?.name}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {user?.email}
                    </p>
                  </div>

                  <Link
                    to={dashboardPath}
                    onClick={closeMenus}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-800"
                  >
                    <LayoutDashboard size={17} />
                    {getDashboardLabel(user?.role)}
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav
            className="flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            <NavLink
              to="/"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? "bg-brand-50 text-brand-800"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/shop"
              onClick={closeMenus}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? "bg-brand-50 text-brand-800"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              Shop
            </NavLink>

            {isAuthenticated && user?.role === "customer" && (
              <>
                <NavLink
                  to="/cart"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  <ShoppingCart size={18} />
                  Shopping Cart
                </NavLink>

                <NavLink
                  to="/orders"
                  onClick={closeMenus}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  My Orders
                </NavLink>
              </>
            )}

            {isAuthenticated ? (
              <>
                <div className="my-2 border-t border-gray-100" />

                <Link
                  to={dashboardPath}
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-brand-50"
                >
                  <LayoutDashboard size={18} />
                  {getDashboardLabel(user?.role)}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <LogOut size={18} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenus}
                  className="flex min-h-11 items-center justify-center rounded-xl bg-brand-700 text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </nav>

          <div className="mt-5 flex items-center gap-2 rounded-xl bg-brand-50 p-3 text-xs font-medium text-brand-800">
            <Leaf size={16} />
            Fresh groceries, delivered to your doorstep.
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;