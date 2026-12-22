
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Package,
  Boxes,
  ShoppingBag,
  UserRound,
  X,
  Leaf,
} from "../../components/ui/icons";

const navigation = [
  {
    label: "Overview",
    path: "/manager",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "My Store",
    path: "/manager/store",
    icon: Store,
  },
  {
    label: "Products",
    path: "/manager/products",
    icon: Package,
  },
  {
    label: "Inventory",
    path: "/manager/inventory",
    icon: Boxes,
  },
  {
    label: "Incoming Orders",
    path: "/manager/orders",
    icon: ShoppingBag,
  },
  {
    label: "My Profile",
    path: "/manager/profile",
    icon: UserRound,
  },
];

const ManagerSidebar = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col",
          "border-r border-gray-100 bg-white transition-transform",
          "lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-white">
              <Leaf size={22} />
            </span>

            <span>
              <span className="block text-lg font-extrabold text-gray-900">
                GreenBasket
              </span>
              <span className="block text-xs font-semibold text-brand-700">
                MANAGER PANEL
              </span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pb-2 pt-7">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Store Management
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-xl px-4 py-3",
                    "text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-brand-50 text-brand-800"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  ].join(" ")
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-gray-100 p-5">
          <NavLink
            to="/"
            onClick={onClose}
            className="text-sm font-semibold text-gray-500 hover:text-brand-700"
          >
            ← Back to Store
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default ManagerSidebar;
