import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import Container from "../../components/ui/Container";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";

import ShippingAddressForm from "../../components/checkout/ShippingAddressForm";
import CartSummary from "../../components/cart/CartSummary";

import { useCart } from "../../context/CartContext";
import { orderService } from "../../services/order.service";

const CheckoutPage = () => {
  const navigate = useNavigate();

  const {
    items,
    subtotal,
    itemCount,
    loading: cartLoading,
    clearCart,
  } = useCart();

  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async (shippingAddress) => {
    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    setSubmitting(true);

    try {
      const result = await orderService.checkout(
        shippingAddress
      );

      const data = result?.data || result;

      const orders = Array.isArray(data?.orders)
        ? data.orders
        : data?.order
          ? [data.order]
          : data?._id
            ? [data]
            : [];

      if (!orders.length) {
        throw new Error(
          "The server did not return the created order information."
        );
      }

      await clearCart();

      toast.success("Your order has been placed!");

      navigate("/order-placed", {
        replace: true,
        state: {
          orders,
          message:
            result?.message || "Your order was created successfully.",
        },
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to place your order."
      );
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
    <div className="min-h-screen bg-gray-50 py-10 sm:py-14">
      <Container>
        <Link
          to="/cart"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand-700"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Confirm your delivery information and place your order.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_350px]">
          <ShippingAddressForm
            onSubmit={handleCheckout}
            submitting={submitting}
          />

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
                    Secure Order Processing
                  </p>

                  <p className="mt-1 text-xs leading-5 text-green-800">
                    The server validates product availability,
                    prices and order totals before creating your order.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center text-xs leading-5 text-gray-400">
              Delivery fee and final totals are calculated by
              the server.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CheckoutPage;