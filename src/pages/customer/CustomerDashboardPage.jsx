
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  ShoppingBag,
  Clock3,
  ArrowRight,
  Package,
  MapPin,
  ChevronRight,
  CircleUserRound,
} from "lucide-react";
import toast from "react-hot-toast";

import { customerService } from "../../services/customer.service";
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

const CustomerDashboardPage = () => {
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      try {
        const [profileData, orderData] = await Promise.all([
          customerService.getProfile(),
          customerService.getOrders({
            page: 1,
            limit: 5,
          }),
        ]);

        if (!mounted) return;

        setProfile(profileData.user);
        setOrders(orderData.orders);
        setPagination(orderData.pagination);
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
    return <LoadingSpinner size="large" />;
  }

  if (!profile) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
        <CircleUserRound
          size={38}
          className="mx-auto text-gray-400"
        />
        <h2 className="mt-3 font-bold text-gray-900">
          Account information unavailable
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Please refresh the page and try again.
        </p>
      </div>
    );
  }

  const activeRecentOrders = orders.filter((order) =>
    ["pending", "confirmed", "processing", "shipped"].includes(
      order.status
    )
  ).length;

  return (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-800 to-brand-600 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/40 bg-white/15 text-3xl font-extrabold">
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

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-green-100">
              Customer Account
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Welcome, {profile.name}
            </h1>
            <p className="mt-2 break-all text-sm text-green-100">
              {profile.email}
            </p>
          </div>

          <Link
            to="/account/profile"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:bg-green-50"
          >
            <UserRound size={17} />
            Edit Profile
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Orders
              </p>
              <p className="mt-2 text-3xl font-extrabold text-gray-900">
                {pagination?.totalOrders || 0}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                All orders placed from your account
              </p>
            </div>

            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <ShoppingBag size={23} />
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Active Recent Orders
              </p>
              <p className="mt-2 text-3xl font-extrabold text-gray-900">
                {activeRecentOrders}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Active orders in the latest 5 orders
              </p>
            </div>

            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Clock3 size={23} />
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">
                Recent Orders
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your latest grocery orders
              </p>
            </div>

            <Link
              to="/orders"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="divide-y divide-gray-100">
            {orders.map((order) => (
              <div
                key={order._id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900">
                    {order.orderNumber}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : ""}
                    {" · "}
                    {order.items?.length || 0} item(s)
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">
                      {currency(order.totalAmount)}
                    </p>
                    <span
                      className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        statusStyles[order.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <Link
                    to="/orders"
                    className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:border-brand-300 hover:text-brand-700"
                    aria-label={`View ${order.orderNumber}`}
                  >
                    <ChevronRight size={18} />
                  </Link>
                </div>
              </div>
            ))}

            {orders.length === 0 && (
              <div className="px-5 py-12 text-center">
                <Package
                  size={34}
                  className="mx-auto text-gray-300"
                />
                <p className="mt-3 font-semibold text-gray-700">
                  No orders yet
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Your grocery orders will appear here.
                </p>
                <Link
                  to="/shop"
                  className="mt-4 inline-flex rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  Start Shopping
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-gray-900">
              Account Details
            </h2>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <UserRound
                  size={18}
                  className="mt-0.5 text-brand-700"
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Full Name</p>
                  <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                    {profile.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShoppingBag
                  size={18}
                  className="mt-0.5 text-brand-700"
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 text-brand-700"
                />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {profile.phone || "Not added"}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/account/profile"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              Manage Profile <ArrowRight size={16} />
            </Link>
          </div>

          <Link
            to="/shop"
            className="flex items-center justify-between rounded-2xl bg-brand-50 p-5 transition hover:bg-brand-100"
          >
            <div>
              <p className="font-bold text-brand-900">
                Need more groceries?
              </p>
              <p className="mt-1 text-sm text-brand-700">
                Explore fresh products.
              </p>
            </div>
            <ArrowRight size={20} className="text-brand-700" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CustomerDashboardPage;
