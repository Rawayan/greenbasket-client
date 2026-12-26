
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, ShieldCheck, CreditCard } from "../../components/ui/icons";

import Container from "../../components/ui/Container";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import Button from "../../components/ui/Button";

import ShippingAddressForm from "../../components/checkout/ShippingAddressForm";
import CartSummary from "../../components/cart/CartSummary";

import { useCart } from "../../contexts/CartContext";
import { orderService } from "../../services/order.service";
import { paymentService } from "../../services/payment.service";
import { paymentQueue } from "../../utils/paymentQueue";

const CheckoutPage = () => {
  const navigate = useNavigate();

  const {
    items,
    subtotal,
    itemCount,
    loading: cartLoading,
    refreshCart,
  } = useCart();

  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const handleCheckout = async (shippingAddress) => {
    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    let firstCreatedOrderId = null;

    setSubmitting(true);
    setCheckoutError("");

    try {
      const orderResult = await orderService.checkout(
        shippingAddress
      );

      const data = orderResult?.data || orderResult;

      const orders = Array.isArray(data?.orders)
        ? data.orders
        : data?.order
          ? [data.order]
          : data?._id
            ? [data]
            : [];

      if (!orders.length) {
        throw new Error(
          "The server did not return any created orders."
        );
      }

      const orderIds = orders
        .map((order) => order._id)
        .filter(Boolean);

      if (orderIds.length !== orders.length) {
        throw new Error(
          "One or more created orders are missing their IDs."
        );
      }

      firstCreatedOrderId = orderIds[0];

      // The backend already clears the cart after order creation.
      await refreshCart().catch(() => {});

      paymentQueue.save({
        currentOrderId: firstCreatedOrderId,
        remainingOrderIds: orderIds.slice(1),
      });

      const session =
        await paymentService.createCheckoutSession(
          firstCreatedOrderId
        );

      window.location.assign(session.checkoutUrl);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to start checkout.";

      setCheckoutError(message);
      toast.error(message);

      // If an order already exists, send the customer
      // to the payment retry page instead of leaving
      // them on an empty checkout screen.
      if (firstCreatedOrderId) {
        navigate(
          `/payment/cancel?orderId=${firstCreatedOrderId}`,
          { replace: true }
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (cartLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner
          size="large"
          label="Preparing checkout..."
        />
      </div>
    );
  }

  if (!items.length) {
    return (
      <Container>
        <div className="py-16">
          <EmptyState
            title="Your cart is empty"
            description="Add products to your cart before proceeding to checkout."
            action={
              <Link
                to="/shop"
                className="rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white hover:bg-brand-800"
              >
                Browse Products
              </Link>
            }
          />
        </div>
      </Container>
    );
  }

  return (
    <div className="min-h-screen bg-transparent py-10 sm:py-14">
      <Container>
        <Link
          to="/cart"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand-700"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="mb-8">
          <h1 className="font-display text-3xl font-semibold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Confirm your delivery information and proceed to secure payment.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="space-y-5">
            <ShippingAddressForm
              onSubmit={handleCheckout}
              submitting={submitting}
            />

            {checkoutError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {checkoutError}
              </div>
            )}
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <CartSummary
              subtotal={subtotal}
              itemCount={itemCount}
              checkoutDisabled
            />

            <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-green-700"
                />

                <div>
                  <p className="text-sm font-bold text-green-900">
                    Secure Stripe Payment
                  </p>

                  <p className="mt-1 text-xs leading-5 text-green-800">
                    Your payment is processed through Stripe Checkout.
                    Card details are not stored by GreenBasket.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white p-3 text-sm text-gray-500">
              <CreditCard size={18} />
              Secure card payment
            </div>

            <p className="text-center text-xs leading-5 text-gray-400">
              Final prices, stock and delivery fees are calculated by the server.
            </p>

            {submitting && (
              <LoadingSpinner
                size="small"
                label="Creating your order and payment session..."
              />
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CheckoutPage;
