import { useEffect, useState } from "react";
import {
  Users,
  Store,
  Package,
  ShoppingBag,
  Wallet,
  CreditCard,
  RefreshCw,
  TrendingUp,
} from "../../components/ui/icons";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { adminService } from "../../services/admin.service";
import AdminStatCard from "../../components/admin/AdminStatCard";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

const currency = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

const statusVariant = (status) => {
  const variants = {
    pending: "warning",
    confirmed: "info",
    processing: "info",
    shipped: "primary",
    delivered: "success",
    cancelled: "danger",
    paid: "success",
    unpaid: "warning",
    failed: "danger",
    refunded: "neutral",
  };

  return variants[status] || "neutral";
};

const AdminOverviewPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const result = await adminService.getDashboard();
      setDashboard(result);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner label="Loading admin dashboard..." />;
  }

  const overview = dashboard?.overview || {};
  const monthlySales = dashboard?.monthlySales || [];
  const recentOrders = dashboard?.recentOrders || [];
  const topProducts = dashboard?.topProducts || [];
  const orderStatuses = dashboard?.orderStatuses || {};

  const maxRevenue = Math.max(
    ...monthlySales.map((item) => Number(item.revenue || 0)),
    1
  );

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-brand-700">
            GREENBASKET ADMIN
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Monitor marketplace activity and business performance.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={RefreshCw}
          onClick={loadDashboard}
        >
          Refresh
        </Button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          title="Total Revenue"
          value={currency(overview.totalRevenue)}
          description="Successfully paid orders"
          icon={Wallet}
          tone="green"
        />

        <AdminStatCard
          title="Total Orders"
          value={overview.totalOrders || 0}
          description="All marketplace orders"
          icon={ShoppingBag}
          tone="blue"
        />

        <AdminStatCard
          title="Total Users"
          value={overview.totalUsers || 0}
          description={`${overview.totalCustomers || 0} customers · ${overview.totalManagers || 0} managers`}
          icon={Users}
          tone="purple"
        />

        <AdminStatCard
          title="Active Stores"
          value={`${overview.activeStores || 0} / ${overview.totalStores || 0}`}
          description="Currently active stores"
          icon={Store}
          tone="amber"
        />

        <AdminStatCard
          title="Total Products"
          value={overview.totalProducts || 0}
          description={`${overview.activeProducts || 0} active products`}
          icon={Package}
          tone="green"
        />

        <AdminStatCard
          title="Pending Payments"
          value={overview.pendingPayments || 0}
          description="Initiated or pending payments"
          icon={CreditCard}
          tone="rose"
        />

        <AdminStatCard
          title="Customers"
          value={overview.totalCustomers || 0}
          description="Registered customer accounts"
          icon={Users}
          tone="blue"
        />

        <AdminStatCard
          title="Store Managers"
          value={overview.totalManagers || 0}
          description="Registered store managers"
          icon={TrendingUp}
          tone="purple"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Monthly Revenue
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Revenue from paid orders over the last six months
              </p>
            </div>
            <Badge variant="success">Paid orders</Badge>
          </div>

          <div className="mt-7 flex h-64 items-end gap-3 sm:gap-5">
            {monthlySales.map((item) => {
              const height = Math.max(
                (Number(item.revenue || 0) / maxRevenue) * 100,
                item.revenue > 0 ? 5 : 0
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
          <h2 className="text-lg font-bold text-gray-900">
            Order Status
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Current order distribution
          </p>

          <div className="mt-5 space-y-4">
            {Object.entries(orderStatuses).map(([status, count]) => {
              const total = Math.max(
                Number(overview.totalOrders || 0),
                1
              );
              const percentage = (Number(count) / total) * 100;

              return (
                <div key={status}>
                  <div className="mb-1.5 flex items-center justify-between gap-3">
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
                      style={{ width: `${percentage}%` }}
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
              <h2 className="font-bold text-gray-900">
                Recent Orders
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Latest marketplace orders
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="text-sm font-semibold text-brand-700 hover:text-brand-900"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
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
                      <Badge variant={statusVariant(order.status)}>
                        {order.status}
                      </Badge>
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
          <div>
            <h2 className="font-bold text-gray-900">
              Top Selling Products
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Ranked by quantity sold
            </p>
          </div>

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

export default AdminOverviewPage;