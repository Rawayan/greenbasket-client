
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Package,
  MapPin,
  Phone,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  XCircle,
  RefreshCw,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { customerService } from "../../services/customer.service";
import { LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

const paymentStyles = {
  unpaid: "bg-gray-100 text-gray-700",
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-green-50 text-green-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-purple-50 text-purple-700",
};

const currency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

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
    return <LoadingSpinner size="large" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-700">
            Your Account
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            My Orders
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Track your grocery orders and view order details.
          </p>
        </div>

        <Button
          variant="outline"
          leftIcon={RefreshCw}
          onClick={() => {
            setLoading(true);
            loadOrders(page);
          }}
        >
          Refresh
        </Button>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total Orders</p>
        <p className="mt-1 text-3xl font-extrabold text-gray-900">
          {pagination.totalOrders}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 bg-white px-5 py-16 text-center shadow-sm">
          <ShoppingBag
            size={40}
            className="mx-auto text-gray-300"
          />
          <h2 className="mt-4 font-bold text-gray-900">
            No orders found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            You haven't placed any grocery orders yet.
          </p>
          <Link
  to="/shop"
  className="mt-5 inline-flex rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800"
>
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
              <article
                key={order._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Order Number
                    </p>

                    <h2 className="mt-1 break-all text-lg font-extrabold text-gray-900">
                      {order.orderNumber}
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : ""}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      {order.items?.[0]?.store?.name || "Store"} • {order.items?.length || 0} item(s)
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-extrabold text-gray-900">
                      {currency(order.totalAmount)}
                    </p>

                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusStyles[order.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {order.status}
                    </span>

                    <p className="mt-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          paymentStyles[order.paymentStatus] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedOrder(
                        isExpanded ? null : order._id
                      )
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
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
                  <div className="space-y-6 border-t border-gray-100 p-5">
                    <section>
                      <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                        <Package
                          size={17}
                          className="text-brand-700"
                        />
                        Order Items
                      </h3>

                      <div className="mt-4 space-y-3">
                        {(order.items || []).map((item, index) => (
                          <div
                            key={`${item.product || item.productName}-${index}`}
                            className="flex items-center gap-3"
                          >
                            {item.productImage ? (
                              <img
                                src={item.productImage}
                                alt={item.productName}
                                className="h-14 w-14 rounded-xl object-cover"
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
                                Store: {item.store?.name || "GreenBasket Store"}
                              </p>
                              <p className="mt-1 text-xs text-gray-500">
                                {item.quantity} x {currency(item.unitPrice)}
                              </p>
                            </div>

                            <p className="text-sm font-bold text-gray-900">
                              {currency(item.subtotal)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="grid gap-5 border-t border-gray-100 pt-5 sm:grid-cols-2">
                      <div>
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
                            Instructions: {address.deliveryInstructions}
                          </p>
                        )}
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-gray-900">
                          Payment & Summary
                        </h3>

                        <div className="mt-3 space-y-2 text-sm">
                          <div className="flex justify-between gap-3 text-gray-600">
                            <span>Subtotal</span>
                            <span>{currency(order.subtotal)}</span>
                          </div>

                          <div className="flex justify-between gap-3 text-gray-600">
                            <span>Delivery Fee</span>
                            <span>{currency(order.deliveryFee)}</span>
                          </div>

                          <div className="flex justify-between gap-3 text-gray-600">
                            <span>Discount</span>
                            <span>-{currency(order.discount)}</span>
                          </div>

                          <div className="flex justify-between gap-3 border-t border-gray-100 pt-3 font-extrabold text-gray-900">
                            <span>Total</span>
                            <span>{currency(order.totalAmount)}</span>
                          </div>
                        </div>
                      </div>
                    </section>

                    {order.notes && (
                      <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                          Order Notes
                        </p>
                        <p className="mt-2 text-sm text-gray-700">
                          {order.notes}
                        </p>
                      </div>
                    )}

                    {order.cancellationReason && (
                      <div className="rounded-xl bg-red-50 p-4">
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
              </article>
            );
          })}
        </div>
      )}

      {pagination.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4">
          <p className="text-sm text-gray-500">
            Page {pagination.currentPage} of {pagination.totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerOrdersPage;
