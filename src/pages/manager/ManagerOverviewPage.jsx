
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Boxes,
  AlertTriangle,
  ShoppingBag,
  Wallet,
  ArrowRight,
  RefreshCw,
  Store,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { managerService } from "../../services/manager.service";
import { LoadingSpinner } from "../../components/ui";

const currency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

const StatCard = ({ title, value, description, icon: Icon, tone }) => {
  const tones = {
    green: "bg-green-50 text-green-700",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    purple: "bg-purple-50 text-purple-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-3 text-2xl font-extrabold text-gray-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>

        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon size={21} />
        </span>
      </div>
    </div>
  );
};

const ManagerOverviewPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const data = await managerService.getDashboard();
      setDashboard(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load manager dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner size="large" />;
  }

  if (!dashboard) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <h2 className="font-bold text-gray-900">
          Dashboard information unavailable
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Please refresh the page or contact the administrator.
        </p>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            loadDashboard();
          }}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  const {
    store,
    overview = {},
    orderStatuses = {},
    monthlySales = [],
    recentOrders = [],
    topProducts = [],
  } = dashboard;

  const maxRevenue = Math.max(
    ...monthlySales.map((item) => Number(item.revenue || 0)),
    1
  );

  const statusEntries = Object.entries(orderStatuses);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-700">
            Manager Overview
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Here is what is happening with your store.
          </p>
        </div>

        <Link
          to="/manager/store"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-brand-300 hover:text-brand-700"
        >
          <StoreIcon />
          Store details
        </Link>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-brand-800 to-brand-600 p-5 text-white shadow-sm sm:p-6">
        <p className="text-sm font-medium text-green-100">
          Your assigned store
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">
              {store?.name || "My Store"}
            </h2>
            <p className="mt-1 text-sm text-green-100">
              {store?.slug || ""}
            </p>
          </div>

          <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold capitalize">
            {store?.status || "Unknown"}
          </span>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Products"
          value={overview.totalProducts || 0}
          description="Products assigned to your store"
          icon={Package}
          tone="green"
        />

        <StatCard
          title="Active Products"
          value={overview.activeProducts || 0}
          description="Currently active products"
          icon={Boxes}
          tone="blue"
        />

        <StatCard
          title="Low Stock"
          value={overview.lowStockProducts || 0}
          description="Products at or below threshold"
          icon={AlertTriangle}
          tone="amber"
        />

        <StatCard
          title="Out of Stock"
          value={overview.outOfStockProducts || 0}
          description="Active products with zero stock"
          icon={Package}
          tone="rose"
        />

        <StatCard
          title="Total Orders"
          value={overview.totalOrders || 0}
          description="Orders containing your store items"
          icon={ShoppingBag}
          tone="purple"
        />

        <StatCard
          title="Paid Revenue"
          value={currency(overview.totalRevenue)}
          description="Revenue from paid store items"
          icon={Wallet}
          tone="green"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="font-bold text-gray-900">Monthly Revenue</h2>
            <p className="mt-1 text-xs text-gray-500">
              Revenue from paid orders over the last six months
            </p>
          </div>

          <div className="mt-7 flex h-64 items-end gap-3 sm:gap-5">
            {monthlySales.map((item) => {
              const height = Math.max(
                (Number(item.revenue || 0) / maxRevenue) * 100,
                item.revenue > 0 ? 4 : 0
              );

              return (
                <div
                  key={`${item.year}-${item.month}`}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-center text-[10px] font-semibold text-gray-500 sm:text-xs">
                    {currency(item.revenue)}
                  </span>

                  <div className="flex h-full w-full items-end">
                    <div
                      className="w-full rounded-t-lg bg-brand-600 transition-all"
                      style={{ height: `${height}%` }}
                      title={`${item.label}: ${currency(item.revenue)}`}
                    />
                  </div>

                  <span className="text-xs font-medium text-gray-500">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-gray-900">Order Status</h2>
          <p className="mt-1 text-xs text-gray-500">
            Current order distribution
          </p>

          <div className="mt-5 space-y-4">
            {statusEntries.map(([status, count]) => {
              const total = Math.max(
                Number(overview.totalOrders || 0),
                1
              );

              return (
                <div key={status}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm capitalize text-gray-600">
                      {status}
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      {count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-brand-600"
                      style={{
                        width: `${(Number(count) / total) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">Recent Orders</h2>
              <p className="mt-1 text-xs text-gray-500">
                Latest orders for your store
              </p>
            </div>

            <Link
              to="/manager/orders"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {order.orderNumber}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {order.customer?.name || "Customer"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.customer?.email || ""}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {currency(order.totalAmount)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          statusStyles[order.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {recentOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      No orders available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-gray-900">Top Selling Products</h2>
          <p className="mt-1 text-xs text-gray-500">
            Ranked by quantity sold
          </p>

          <div className="mt-5 space-y-4">
            {topProducts.map((product, index) => (
              <div
                key={product._id || product.productName}
                className="flex items-center gap-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700">
                  {index + 1}
                </span>

                {product.productImage ? (
                  <img
                    src={product.productImage}
                    alt={product.productName}
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-lg bg-gray-100" />
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-800">
                    {product.productName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {product.quantitySold} sold
                  </p>
                </div>

                <p className="text-xs font-bold text-gray-700">
                  {currency(product.revenue)}
                </p>
              </div>
            ))}

            {topProducts.length === 0 && (
              <p className="py-8 text-center text-sm text-gray-500">
                No sales data available yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const StoreIcon = () => <Store size={16} />;

export default ManagerOverviewPage;
