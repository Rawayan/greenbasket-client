
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ShoppingBag,
  Package,
  PackageOpen,
  MapPin,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  XCircle,
  RefreshCw,
  Sparkles,
  CalendarDays,
  Store,
  Wallet,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { customerService } from "../../services/customer.service";
import { Container, LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
  processing: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  shipped: "bg-purple-50 text-purple-700 ring-purple-200",
  delivered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-red-50 text-red-700 ring-red-200",
};

const paymentStyles = {
  unpaid: "bg-gray-100 text-gray-600 ring-gray-200",
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  failed: "bg-red-50 text-red-700 ring-red-200",
  refunded: "bg-purple-50 text-purple-700 ring-purple-200",
};

const formatStatus = (value) =>
  String(value || "unknown").replace(/_/g, " ");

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

const currency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const StatusBadge = ({ value, styles }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
      styles[value] || "bg-gray-100 text-gray-600 ring-gray-200"
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
    {formatStatus(value)}
  </span>
);

const CustomerOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({
    totalOrders: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 10,
  });

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(null);

  const loadOrders = async (selectedPage = page) => {
    try {
      const result = await customerService.getOrders({
        page: selectedPage,
        limit: 10,
      });

      setOrders(result.orders);
      setPagination(result.pagination);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load your orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadOrders(page);
  }, [page]);

  const handleCancelOrder = async (order) => {
    const reason = window.prompt(
      `Why do you want to cancel order ${order.orderNumber}? (Optional)`
    );

    if (reason === null) return;

    if (reason.trim().length > 500) {
      toast.error("Cancellation reason cannot exceed 500 characters.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to cancel ${order.orderNumber}?`
    );

    if (!confirmed) return;

    setCancellingOrder(order._id);

    try {
      await customerService.cancelOrder(
        order._id,
        reason.trim()
      );

      toast.success("Order cancelled successfully.");
      await loadOrders(page);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not cancel this order."
      );
    } finally {
      setCancellingOrder(null);
    }
  };

  if (loading) {
    return (
      <div className="py-16">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="bg-transparent py-8 sm:py-10">
      <Container className="max-w-5xl space-y-6 sm:space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-emerald-600 p-6 text-white shadow-lg sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 left-1/3 h-32 w-32 rounded-full bg-lime-300/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-green-100">
                <Sparkles size={13} />
                Your Account
              </p>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                My Orders
              </h1>

              <p className="mt-2 max-w-lg text-sm leading-6 text-green-100/90">
                Track your grocery orders and view order details.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:items-end">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-green-100/80">
                  Total Orders
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white">
                  {pagination.totalOrders}
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                leftIcon={RefreshCw}
                onClick={() => {
                  setLoading(true);
                  loadOrders(page);
                }}
              >
                Refresh
              </Button>
            </div>
          </div>
        </motion.section>

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <PackageOpen size={32} />
            </div>

            <h2 className="mt-5 text-lg font-extrabold text-gray-900">
              No orders found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              You haven't placed any grocery orders yet.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
            >
              <ShoppingBag size={17} />
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const isExpanded = expandedOrder === order._id;

              const canCancel =
                ["pending", "confirmed"].includes(order.status) &&
                order.paymentStatus !== "paid";

              const address = order.shippingAddress || {};

              return (
                <motion.article
                  key={order._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 p-5 sm:p-6">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        <Package
                          size={14}
                          className="text-brand-600"
                        />
                        Order Number
                      </p>

                      <h2 className="mt-2 break-all text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl">
                        {order.orderNumber}
                      </h2>

                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500">
                        <CalendarDays size={14} />
                        {formatDate(order.createdAt)}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
                          <Store size={13} />
                          {order.items?.[0]?.store?.name ||
                            "GreenBasket Store"}
                        </span>

                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                          {order.items?.length || 0} item(s)
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <p className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
                        {currency(order.totalAmount)}
                      </p>

                      <StatusBadge
                        value={order.status}
                        styles={statusStyles}
                      />

                      <StatusBadge
                        value={order.paymentStatus}
                        styles={paymentStyles}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50/70 px-5 py-3.5 sm:px-6">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedOrder(
                          isExpanded ? null : order._id
                        )
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
                    >
                      {isExpanded ? (
                        <>
                          Hide Details <ChevronUp size={17} />
                        </>
                      ) : (
                        <>
                          View Details <ChevronDown size={17} />
                        </>
                      )}
                    </button>

                    {canCancel && (
                      <Button
                        variant="danger"
                        size="sm"
                        leftIcon={XCircle}
                        loading={cancellingOrder === order._id}
                        disabled={Boolean(cancellingOrder)}
                        onClick={() => handleCancelOrder(order)}
                      >
                        Cancel Order
                      </Button>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="space-y-5 border-t border-gray-100 p-5 sm:p-6">
                      <section className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4 sm:p-5">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                          <Package
                            size={17}
                            className="text-brand-700"
                          />
                          Order Items
                        </h3>

                        <div className="mt-4 space-y-3">
                          {(order.items || []).map(
                            (item, index) => (
                              <div
                                key={`${item.product || item.productName}-${index}`}
                                className="flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-gray-100/80"
                              >
                                {item.productImage ? (
                                  <img
                                    src={item.productImage}
                                    alt={item.productName}
                                    className="h-14 w-14 rounded-xl object-cover ring-1 ring-gray-100"
                                  />
                                ) : (
                                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                    <Package size={20} />
                                  </div>
                                )}

                                <div className="min-w-0 flex-1">
                                  <p className="font-semibold text-gray-800">
                                    {item.productName}
                                  </p>
                                  <p className="mt-1 text-xs text-gray-500">
                                    SKU: {item.sku || "—"}
                                  </p>
                                  <p className="mt-1 text-xs text-gray-500">
                                    Store:{" "}
                                    {item.store?.name ||
                                      "GreenBasket Store"}
                                  </p>
                                  <p className="mt-1 text-xs text-gray-500">
                                    {item.quantity} x{" "}
                                    {currency(item.unitPrice)}
                                  </p>
                                </div>

                                <p className="text-sm font-bold text-gray-900">
                                  {currency(item.subtotal)}
                                </p>
                              </div>
                            )
                          )}
                        </div>
                      </section>

                      <section className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
                          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                            <MapPin
                              size={17}
                              className="text-brand-700"
                            />
                            Delivery Address
                          </h3>

                          <p className="mt-3 text-sm font-semibold text-gray-800">
                            {address.recipientName}
                          </p>

                          <p className="mt-1 text-sm leading-6 text-gray-600">
                            {[
                              address.street,
                              address.city,
                              address.district,
                              address.postalCode,
                            ]
                              .filter(Boolean)
                              .join(", ")}
                          </p>

                          {address.phone && (
                            <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                              <Phone size={15} />
                              {address.phone}
                            </p>
                          )}

                          {address.deliveryInstructions && (
                            <p className="mt-3 text-xs leading-5 text-gray-500">
                              Instructions:{" "}
                              {address.deliveryInstructions}
                            </p>
                          )}
                        </div>

                        <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
                          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                            <Wallet
                              size={17}
                              className="text-brand-700"
                            />
                            Payment & Summary
                          </h3>

                          <div className="mt-3 space-y-2 text-sm">
                            <div className="flex justify-between gap-3 text-gray-600">
                              <span>Subtotal</span>
                              <span>{currency(order.subtotal)}</span>
                            </div>

                            <div className="flex justify-between gap-3 text-gray-600">
                              <span>Delivery Fee</span>
                              <span>
                                {currency(order.deliveryFee)}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3 text-gray-600">
                              <span>Discount</span>
                              <span>
                                -{currency(order.discount)}
                              </span>
                            </div>

                            <div className="flex justify-between gap-3 border-t border-gray-200 pt-3 font-extrabold text-gray-900">
                              <span>Total</span>
                              <span>
                                {currency(order.totalAmount)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </section>

                      {order.notes && (
                        <div className="rounded-2xl border border-gray-100 bg-brand-50/60 p-4">
                          <p className="text-xs font-bold uppercase tracking-wide text-brand-800">
                            Order Notes
                          </p>
                          <p className="mt-2 text-sm text-gray-700">
                            {order.notes}
                          </p>
                        </div>
                      )}

                      {order.cancellationReason && (
                        <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
                          <p className="text-xs font-bold uppercase tracking-wide text-red-700">
                            Cancellation Reason
                          </p>
                          <p className="mt-2 text-sm text-red-800">
                            {order.cancellationReason}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">
              Page {pagination.currentPage} of{" "}
              {pagination.totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-xl border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-xl border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default CustomerOrdersPage;
