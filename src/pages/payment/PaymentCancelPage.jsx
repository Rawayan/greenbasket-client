
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, CreditCard, ShoppingBag } from "../../components/ui/icons";
import toast from "react-hot-toast";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";

import { paymentService } from "../../services/payment.service";
import { paymentQueue } from "../../utils/paymentQueue";

const PaymentCancelPage = () => {
  const [searchParams] = useSearchParams();
  const urlOrderId = searchParams.get("orderId");

  const [retrying, setRetrying] = useState(false);
  const [error, setError] = useState("");

  const handleRetryPayment = async () => {
    const queue = paymentQueue.get();

    const orderId =
      urlOrderId || queue?.currentOrderId;

    if (!orderId) {
      setError(
        "Order reference was not found. Please open My Orders and select the unpaid order."
      );
      return;
    }

    setRetrying(true);
    setError("");

    try {
      const session =
        await paymentService.createCheckoutSession(orderId);

      paymentQueue.save({
        currentOrderId: orderId,
        remainingOrderIds: queue?.remainingOrderIds || [],
      });

      window.location.assign(session.checkoutUrl);
    } catch (retryError) {
      const message =
        retryError?.response?.data?.message ||
        retryError.message ||
        "Unable to retry payment.";

      setError(message);
      toast.error(message);
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center bg-gray-50 py-14">
      <Container size="narrow">
        <div className="rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <AlertCircle size={44} />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
            Payment Not Completed
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            You returned from Stripe Checkout without completing the payment.
            Your existing order has not been deleted.
          </p>

          {urlOrderId && (
            <div className="mt-6 rounded-xl bg-gray-50 p-4 text-left">
              <p className="text-xs text-gray-500">
                Order Reference
              </p>

              <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                {urlOrderId}
              </p>
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-left text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="mt-8 space-y-3">
            <Button
              fullWidth
              size="lg"
              loading={retrying}
              onClick={handleRetryPayment}
            >
              <CreditCard size={18} />
              Retry Payment with Stripe
            </Button>

            <Link to="/orders" className="block">
              <Button fullWidth variant="outline">
                <ShoppingBag size={18} />
                View My Orders
              </Button>
            </Link>

            <Link
              to="/shop"
              className="inline-block pt-2 text-sm font-semibold text-gray-500 hover:text-brand-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default PaymentCancelPage;
