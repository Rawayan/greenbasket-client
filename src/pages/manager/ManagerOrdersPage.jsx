
import { useEffect, useState } from "react";
import {
  ShoppingBag,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Package,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { managerService } from "../../services/manager.service";
import { LoadingSpinner } from "../../components/ui";
import Button from "../../components/ui/Button";

const statusOptions = [
  "pending",
  "confirmed",
  "processing",
  "ready_for_delivery",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  ready_for_delivery: "bg-cyan-50 text-cyan-700",
  out_for_delivery: "bg-purple-50 text-purple-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

const statusLabel = (status) => (status || "").replaceAll("_", " ");

const currency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const ManagerOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalOrders: 0,
  });
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const loadOrders = async (selectedPage = page) => {
    try {
      const result = await managerService.getOrders({
        page: selectedPage,
        limit: 20,
        ...(statusFilter ? { status: statusFilter } : {}),
      });

      setOrders(result.orders || []);
      setPagination(
        result.pagination || {
          currentPage: selectedPage,
          totalPages: 1,
          totalOrders: result.orders?.length || 0,
        }
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not load incoming orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadOrders(page);
  }, [page, statusFilter]);

  const handleStatusUpdate = async (order, targetStatus) => {
    if (!targetStatus || targetStatus === order.status) return;

    const confirmed = window.confirm(
      `Change order ${order.orderNumber} status from ${statusLabel(order.status)} to ${statusLabel(targetStatus)}?`
    );

    if (!confirmed) return;

    setUpdatingOrderId(order._id);

    try {
      await managerService.updateOrderStatus(order._id, targetStatus);
      toast.success(`Order updated to ${statusLabel(targetStatus)}.`);
      await loadOrders(page);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update order status.");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const changeFilter = (event) => {
    setPage(1);
    setStatusFilter(event.target.value);
  };

  if (loading) {
    return <LoadingSpinner size="large" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-700">
            Store Management
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Incoming Orders
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            View customer orders and manage their delivery progress.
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

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <div>
          <p className="text-sm text-gray-500">Total matching orders</p>
          <p className="mt-1 text-2xl font-extrabold text-gray-900">
            {pagination.totalOrders || 0}
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={changeFilter}
          className="min-w-48 rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
        >
          <option value="">All statuses</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>{statusLabel(status)}</option>
          ))}
        </select>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 bg-white px-5 py-16 text-center shadow-sm">
          <ShoppingBag
            size={38}
            className="mx-auto text-gray-300"
          />
          <h2 className="mt-4 font-bold text-gray-800">
            No orders found
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            New orders for your store will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const targetStatus = nextStatus[order.status];
            const address = order.shippingAddress || [];

            return (
              <article
                key={order._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Order Number
                    </p>
                    <h2 className="mt-1 text-lg font-extrabold text-gray-900">
                      {order.orderNumber}
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                        statusStyles[order.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {statusLabel(order.status)}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                        order.paymentStatus === "paid"
                          ? "bg-green-50 text-green-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      Payment: {order.paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="grid gap-6 p-5 lg:grid-cols-[1.2fr_1fr]">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                      <Package size={17} className="text-brand-700" />
                      Ordered Items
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
                              className="h-12 w-12 rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                              <Package size={18} />
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-800">
                              {item.productName}
                            </p>
                            <p className="text-xs text-gray-500">
                              {item.quantity} × {currency(item.unitPrice)}
                            </p>
                          </div>

                          <p className="text-sm font-bold text-gray-800">
                            {currency(item.subtotal)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <span className="text-sm font-semibold text-gray-600">
                        Order Total
                      </span>
                      <span className="text-lg font-extrabold text-gray-900">
                        {currency(order.totalAmount)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <h3 className="text-sm font-bold text-gray-900">
                      Customer & Delivery
                    </h3>

                    <p className="mt-3 font-semibold text-gray-800">
                      {order.customer?.name || address.recipientName || "Customer"}
                    </p>

                    {order.customer?.email && (
                      <p className="mt-1 break-all text-xs text-gray-500">
                        {order.customer.email}
                      </p>
                    )}

                    {address.phone && (
                      <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                        <Phone size={15} />
                        {address.phone}
                      </p>
                    )}

                    <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-gray-600">
                      <MapPin
                        size={16}
                        className="mt-1 shrink-0"
                      />
                      <span>
                        {[
                          address.street,
                          address.city,
                          address.district,
                          address.postalCode,
                        ]
                          .filter(Boolean)
                          .join(", ") || "No address information"}
                      </span>
                    </p>

                    {address.deliveryInstructions && (
                      <p className="mt-3 text-xs leading-5 text-gray-500">
                        Instructions: {address.deliveryInstructions}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4">
                  <p className="text-xs text-gray-500">
                    Update status: pending / confirmed / processing / ready for delivery / out for delivery / delivered / cancelled
                  </p>

                  <div className="flex items-center gap-2">
                    <select
                      value={order.status}
                      disabled={updatingOrderId === order._id}
                      onChange={(e) => handleStatusUpdate(order, e.target.value)}
                      className="rounded-xl border border-gray-200 px-3 py-2 text-sm capitalize outline-none focus:border-brand-500"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status} disabled={status === "pending" && order.status !== "pending"}>
                          {statusLabel(status)}
                        </option>
                      ))}
                    </select>
                    {updatingOrderId === order._id && (
                      <span className="text-xs text-gray-500">Updating...</span>
                    )}
                  </div>
                </div>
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

export default ManagerOrdersPage;
