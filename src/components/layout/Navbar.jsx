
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
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { ROUTES } from "../../routes/routePaths";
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

  const handleLogout = async () => {
    try {
      await logout();
      closeMenus();
      navigate(ROUTES.LOGIN);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const getDashboardRoute = () => {
    switch (user?.role) {
      case "admin":
        return ROUTES.ADMIN_DASHBOARD;
      case "manager":
        return ROUTES.MANAGER_DASHBOARD;
      default:
        return ROUTES.CUSTOMER_DASHBOARD;
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? "text-emerald-600"
        : "text-gray-700 hover:text-emerald-600"
    }`;

  const navigationLinks = [
    { label: "Home", path: ROUTES.HOME },
    { label: "Shop", path: ROUTES.SHOP },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to={ROUTES.HOME}
          onClick={closeMenus}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Package size={23} />
          </div>

          <span className="text-xl font-bold tracking-tight text-gray-900">
            Green<span className="text-emerald-600">Basket</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {isAuthenticated && user?.role === "customer" && (
            <Link
              to={ROUTES.CART}
              className="relative rounded-full p-2 text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-600"
              aria-label={`Shopping cart with ${itemCount} items`}
            >
              <ShoppingCart size={22} />

              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-xs font-semibold text-white">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>
          )}

          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((previous) => !previous)}
                className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-emerald-300 hover:bg-emerald-50"
              >
                <User size={17} />
                <span className="max-w-28 truncate">
                  {user?.name || user?.fullName || "Account"}
                </span>
                <ChevronDown size={15} />
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                  <Link
                    to={getDashboardRoute()}
                    onClick={closeMenus}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  {user?.role === "customer" && (
                    <Link
                      to={ROUTES.ORDERS}
                      onClick={closeMenus}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <Package size={17} />
                      My Orders
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to={ROUTES.LOGIN}>
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>

              <Link to={ROUTES.REGISTER}>
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden">
          {isAuthenticated && user?.role === "customer" && (
            <Link
              to={ROUTES.CART}
              onClick={closeMenus}
              className="relative rounded-full p-2 text-gray-700"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={22} />

              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-xs font-semibold text-white">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm font-medium ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardRoute()}
                  onClick={closeMenus}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Dashboard
                </Link>

                {user?.role === "customer" && (
                  <>
                    <Link
                      to={ROUTES.CART}
                      onClick={closeMenus}
                      className="rounded-lg px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      My Cart ({itemCount})
                    </Link>

                    <Link
                      to={ROUTES.ORDERS}
                      onClick={closeMenus}
                      className="rounded-lg px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      My Orders
                    </Link>
                  </>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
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
                  <Button variant="outline" block>
                    Login
                  </Button>
                </Link>

                <Link
                  to={ROUTES.REGISTER}
                  onClick={closeMenus}
                  className="flex-1"
                >
                  <Button block>Register</Button>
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
