import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  ShoppingCart,
  User,
  LogOut,
  LayoutDashboard,
  Package,
  ChevronDown,
  Sparkles,
} from "../../components/ui/icons";

import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import { ROUTES } from "../routing/routePaths";
import Button from "../ui/Button";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();

  const navigate = useNavigate();

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  };

  const getDashboardRoute = () => {
    switch (user?.role) {
      case "admin":
        return ROUTES.ADMIN;

      case "manager":
        return ROUTES.MANAGER;

      default:
        return ROUTES.ACCOUNT;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      closeMenus();
      navigate(ROUTES.LOGIN);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinkClass = ({ isActive }) =>
    [
      "relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
      isActive
        ? "bg-brand-50 text-brand-800 shadow-sm"
        : "text-gray-600 hover:bg-gray-50 hover:text-brand-700",
    ].join(" ");

  const navigationLinks = [
    { label: "Home", path: ROUTES.HOME },
    { label: "Shop", path: ROUTES.SHOP },
  ];

  const CartIcon = () => (
    <Link
      to={ROUTES.CART}
      onClick={closeMenus}
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-brand-50 hover:text-brand-700"
      aria-label={`Shopping cart with ${itemCount} items`}
    >
      <ShoppingCart size={20} />

      {itemCount > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-700 px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/70 shadow-[0_10px_30px_rgb(28_33_29/0.07)] backdrop-blur-xl">
      <div className="h-0.5 w-full bg-gradient-to-r from-brand-700 via-accent-500 to-brand-400" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between border-b border-[var(--gb-border)]/70 px-4 sm:px-6 lg:px-8">
        <Link
          to={ROUTES.HOME}
          onClick={closeMenus}
          className="group flex items-center gap-2.5"
        >
          <img
            src="/shopping-basket.png"
            alt="GreenBasket logo"
            className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span className="font-logo text-2xl font-bold tracking-tight text-gray-900">
            Green<span className="text-brand-700">Basket</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navigationLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
            >
              {item.label}
            </NavLink>
          ))}

          {isAuthenticated && user?.role && (
            <NavLink to={getDashboardRoute()} className={navLinkClass}>
              Dashboard
            </NavLink>
          )}

          {isAuthenticated && user?.role === "customer" && (
            <NavLink to={ROUTES.ASSISTANT} className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={15} />
                AI Assistant
              </span>
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {(!isAuthenticated || user?.role === "customer") && <CartIcon />}

          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setAccountMenuOpen((previous) => !previous)
                }
                className="flex items-center gap-2 rounded-full border border-[var(--gb-border)] bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50"
              >
                <User size={17} />

                <span className="max-w-28 truncate">
                  {user?.name || user?.fullName || "Account"}
                </span>

                <ChevronDown size={15} />
              </button>

              {accountMenuOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close account menu"
                    onClick={closeMenus}
                    className="fixed inset-0 z-40 cursor-default"
                  />
                  <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-[var(--gb-border)] bg-white py-2 shadow-xl">
                    <Link
                      to={getDashboardRoute()}
                      onClick={closeMenus}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-brand-50 hover:text-brand-800"
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </Link>

                    {user?.role === "customer" && (
                      <>
                        <Link
                          to={ROUTES.ORDERS}
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-brand-50 hover:text-brand-800"
                        >
                          <Package size={17} />
                          My Orders
                        </Link>

                        <Link
                          to={ROUTES.ASSISTANT}
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-brand-50 hover:text-brand-800"
                        >
                          <Sparkles size={17} />
                          AI Assistant
                        </Link>
                      </>
                    )}

                    <div className="my-1 h-px bg-[var(--gb-border)]" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to={ROUTES.LOGIN}>
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>

              <Link to={ROUTES.REGISTER}>
                <Button size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {(!isAuthenticated || user?.role === "customer") && <CartIcon />}

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen((previous) => !previous)
            }
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[var(--gb-border)] bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenus}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-3 py-3 text-sm font-medium transition",
                    isActive
                      ? "bg-brand-50 text-brand-800"
                      : "text-gray-700 hover:bg-gray-50",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}

            {isAuthenticated && user?.role === "customer" && (
              <Link
                to={ROUTES.ASSISTANT}
                onClick={closeMenus}
                className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                <Sparkles size={17} />
                AI Assistant
              </Link>
            )}

            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardRoute()}
                  onClick={closeMenus}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Dashboard
                </Link>

                {user?.role === "customer" && (
                  <>
                    <Link
                      to={ROUTES.CART}
                      onClick={closeMenus}
                      className="rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      My Cart ({itemCount})
                    </Link>

                    <Link
                      to={ROUTES.ORDERS}
                      onClick={closeMenus}
                      className="rounded-xl px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      My Orders
                    </Link>
                  </>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-3 flex gap-3">
                <Link
                  to={ROUTES.LOGIN}
                  onClick={closeMenus}
                  className="flex-1"
                >
                  <Button variant="outline" fullWidth>
                    Login
                  </Button>
                </Link>

                <Link
                  to={ROUTES.REGISTER}
                  onClick={closeMenus}
                  className="flex-1"
                >
                  <Button fullWidth>
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
