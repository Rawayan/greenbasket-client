import { Link, useLocation, Navigate } from "react-router-dom";
import { CheckCircle2, Package, ShoppingBag } from "../../components/ui/icons";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const OrderPlacedPage = () => {
  const location = useLocation();

  const orders = location.state?.orders || [];

  if (!orders.length) {
    return <Navigate to="/account/orders" replace />;
  }

  return (
    <div className="min-h-screen bg-transparent py-14">
      <Container narrow>
        <div className="rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CheckCircle2 size={42} />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
            Order Placed!
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your order has been submitted successfully.
            You can view its details from your account.
          </p>

          <div className="mt-8 space-y-3 text-left">
            {orders.map((order) => (
              <div
                key={order._id || order.orderNumber}
                className="rounded-2xl border border-gray-100 p-4"
              >
                <div className="flex items-center gap-3">
                  <Package
                    size={20}
                    className="text-brand-700"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-400">
                      Order Number
                    </p>

                    <p className="break-all font-bold text-gray-900">
                      {order.orderNumber || order._id}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">
                    Order Total
                  </span>

                  <span className="font-bold text-gray-900">
                    {formatPrice(order.totalAmount)}
                  </span>
                </div>

                <div className="mt-2 flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">
                    Payment Status
                  </span>

                  <span className="font-semibold capitalize text-amber-700">
                    {order.paymentStatus || "unpaid"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/account/orders" className="flex-1">
              <Button fullWidth leftIcon={Package}>
                My Orders
              </Button>
            </Link>

            <Link to="/shop" className="flex-1">
              <Button
                fullWidth
                variant="outline"
                leftIcon={ShoppingBag}
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OrderPlacedPage;
