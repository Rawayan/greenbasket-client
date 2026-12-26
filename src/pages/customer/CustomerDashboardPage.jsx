import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Mail,
  MapPin,
  Package,
  Phone,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  UserRound,
  Wallet,
  XCircle,
} from "../../components/ui/icons";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import toast from "react-hot-toast";

import { customerService } from "../../services/customer.service";
import { Container, LoadingSpinner } from "../../components/ui";

const currency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
  processing: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  ready_for_delivery: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  out_for_delivery: "bg-sky-50 text-sky-700 ring-sky-200",
  shipped: "bg-purple-50 text-purple-700 ring-purple-200",
  delivered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-red-50 text-red-700 ring-red-200",
};

const paymentStyles = {
  unpaid: "bg-gray-100 text-gray-600",
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-purple-50 text-purple-700",
};

const formatStatus = (value) =>
  String(value || "unknown").replace(/_/g, " ");

const StatCard = ({ icon: Icon, label, value, hint, tone }) => {
  const tones = {
    green: "bg-brand-50 text-brand-700",
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
    red: "bg-red-50 text-red-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
            {value}
          </p>
          <p className="mt-2 text-xs leading-5 text-gray-500">{hint}</p>
        </div>
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tones[tone] || tones.green}`}
        >
          <Icon size={22} />
        </span>
      </div>
    </motion.div>
  );
};

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-gray-100 bg-white px-3 py-2 shadow-lg">
      <p className="text-xs font-semibold text-gray-700">{label}</p>
      <p className="mt-1 text-sm font-bold text-brand-700">
        {payload[0].value} order{payload[0].value === 1 ? "" : "s"}
      </p>
    </div>
  );
};

const CustomerDashboardPage = () => {
  const [profile, setProfile] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      try {
        const [profileData, dashboardData] = await Promise.all([
          customerService.getProfile(),
          customerService.getDashboard(),
        ]);

        if (!mounted) return;

        setProfile(profileData.user);
        setDashboard(dashboardData);
      } catch (error) {
        if (mounted) {
          toast.error(
            error.response?.data?.message ||
              "Could not load your account dashboard."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="py-16">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="py-8 sm:py-10">
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
            <CircleUserRound size={42} className="mx-auto text-gray-300" />
            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Account information unavailable
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Please refresh the page and try again.
            </p>
          </div>
        </Container>
      </div>
    );
  }

  const overview = dashboard?.overview || {};
  const recentOrders = dashboard?.recentOrders || [];
  const orderHistory = (dashboard?.orderHistory || []).map((item) => ({
    ...item,
    name: item.label,
  }));
  const hasOrderHistory = orderHistory.some((item) => item.orders > 0);

  return (
    <div className="bg-transparent py-8 sm:py-10">
      <Container className="space-y-6 sm:space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-emerald-600 p-6 text-white shadow-lg sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 left-1/3 h-32 w-32 rounded-full bg-lime-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/30 bg-white/15 text-3xl font-extrabold shadow-inner sm:h-24 sm:w-24">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  profile.name?.charAt(0)?.toUpperCase() || "C"
                )}
              </div>

              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-green-100">
                  <Sparkles size={13} />
                  Customer Dashboard
                </p>
                <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Welcome back, {profile.name?.split(" ")[0] || "there"}
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-green-100/90">
                  Track your grocery orders, manage your profile, and keep an eye
                  on your shopping activity in one place.
                </p>
                <p className="mt-3 break-all text-sm text-green-100/80">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-[300px] lg:flex-col lg:items-stretch">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-green-100/80">
                  Total Spent
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white">
                  {currency(overview.totalSpent)}
                </p>
                <p className="mt-1 text-xs text-green-100/70">
                  From paid orders
                </p>
              </div>

              <div className="flex gap-3">
                <Link
                  to="/shop"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold !text-brand-800 shadow-sm transition hover:bg-green-50"
                >
                  <ShoppingCart size={16} className="text-brand-700" />
                  Shop Now
                </Link>
                <Link
                  to="/account/profile"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-sm font-semibold !text-white transition hover:bg-white/10"
                >
                  <UserRound size={16} />
                  Profile
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={ShoppingBag}
          label="Total Orders"
          value={overview.totalOrders || 0}
          hint="All orders placed from your account"
          tone="green"
        />
        <StatCard
          icon={Clock3}
          label="Pending Orders"
          value={overview.pendingOrders || 0}
          hint="Orders currently being processed"
          tone="amber"
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed Orders"
          value={overview.deliveredOrders || 0}
          hint="Orders delivered successfully"
          tone="blue"
        />
        <StatCard
          icon={XCircle}
          label="Cancelled Orders"
          value={overview.cancelledOrders || 0}
          hint="Orders that were cancelled"
          tone="red"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                Activity
              </p>
              <h2 className="mt-2 text-lg font-bold text-gray-900">
                Order Activity
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your orders over the last 6 months
              </p>
            </div>
            <div className="rounded-xl bg-brand-50 px-3 py-2 text-right">
              <p className="text-xs font-medium text-brand-700">Paid orders</p>
              <p className="text-lg font-extrabold text-brand-900">
                {overview.paidOrders || 0}
              </p>
            </div>
          </div>

          <div className="mt-6 h-72">
            {hasOrderHistory ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={orderHistory}
                  margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#edf2ee" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: "#f0fdf4" }} />
                  <Bar
                    dataKey="orders"
                    name="Orders"
                    fill="#15803d"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={52}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-sm">
                  <CalendarClock size={26} />
                </div>
                <p className="mt-4 font-semibold text-gray-800">
                  No order activity yet
                </p>
                <p className="mt-1 max-w-sm text-sm leading-6 text-gray-500">
                  Your monthly order activity will appear here after you place
                  your first order.
                </p>
                <Link
                  to="/shop"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Start Shopping
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Account Snapshot
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your personal details
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <UserRound size={20} />
            </span>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-3">
              <BadgeCheck size={18} className="mt-0.5 shrink-0 text-brand-700" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">Full name</p>
                <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                  {profile.name}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-brand-700" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">Email address</p>
                <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-brand-700" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">Phone number</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {profile.phone || "Not added yet"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-700" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">Default address</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                  {[
                    profile.address?.street,
                    profile.address?.city,
                    profile.address?.district,
                  ]
                    .filter(Boolean)
                    .join(", ") || "Add your delivery address in profile"}
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/account/profile"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          >
            Manage Profile
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
              <p className="mt-1 text-sm text-gray-500">
                A quick summary of your latest orders
              </p>
            </div>
            <Link
              to="/orders"
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 hover:text-brand-800"
            >
              View all orders
              <ArrowRight size={15} />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Package size={30} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                No orders yet
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                Once you place an order, it will show up here with its current
                status.
              </p>
              <Link
                to="/shop"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Browse Products
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex flex-col gap-4 px-5 py-4 transition hover:bg-gray-50/70 sm:px-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <ShoppingBag size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-semibold text-gray-900">
                          {order.orderNumber}
                        </p>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ring-1 ring-inset ${
                            statusStyles[order.status] ||
                            "bg-gray-100 text-gray-600 ring-gray-200"
                          }`}
                        >
                          {formatStatus(order.status)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">
                        {formatDate(order.createdAt)} • {order.items?.length || 0} item
                        {(order.items?.length || 0) === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="sm:text-right">
                      <p className="text-base font-bold text-gray-900">
                        {currency(order.totalAmount)}
                      </p>
                      <span
                        className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${
                          paymentStyles[order.paymentStatus] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {formatStatus(order.paymentStatus || "unpaid")}
                      </span>
                    </div>
                    <Link
                      to="/orders"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-brand-300 hover:bg-white hover:text-brand-700"
                      aria-label={`View order ${order.orderNumber}`}
                    >
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>
            <p className="mt-1 text-sm text-gray-500">
              Everything you need, close by
            </p>

            <div className="mt-4 space-y-3">
              <Link
                to="/orders"
                className="group flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-brand-200 hover:bg-brand-50/50"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Package size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">My Orders</p>
                  <p className="text-xs text-gray-500">Track and manage orders</p>
                </div>
                <ArrowRight
                  size={17}
                  className="text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                />
              </Link>

              <Link
                to="/cart"
                className="group flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-brand-200 hover:bg-brand-50/50"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <ShoppingCart size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">My Cart</p>
                  <p className="text-xs text-gray-500">Review items before checkout</p>
                </div>
                <ArrowRight
                  size={17}
                  className="text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                />
              </Link>

              <Link
                to="/assistant"
                className="group flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-brand-200 hover:bg-brand-50/50"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Sparkles size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">AI Assistant</p>
                  <p className="text-xs text-gray-500">Get grocery help and ideas</p>
                </div>
                <ArrowRight
                  size={17}
                  className="text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
                />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-brand-800 to-brand-600 p-5 text-white shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <Wallet size={22} />
            </div>
            <p className="mt-4 text-lg font-bold">Fresh groceries, delivered.</p>
            <p className="mt-1 text-sm leading-6 text-green-100/90">
              Stock up on daily essentials and discover fresh picks from local
              stores.
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold !text-brand-800 shadow-sm transition hover:bg-green-50"
            >
              Explore Shop
              <ArrowRight size={16} className="text-brand-700" />
            </Link>
          </div>
        </div>
      </section>
      </Container>
    </div>
  );
};

export default CustomerDashboardPage;
