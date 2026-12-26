
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Clock3,
  Package,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "../../components/ui/icons";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

import { paymentService } from "../../services/payment.service";
import { paymentQueue } from "../../utils/paymentQueue";

const PaymentSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const paymentId = searchParams.get("payment_id");

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [nextOrderPending, setNextOrderPending] = useState(false);

  const continuationStarted = useRef(false);

  const formatPrice = (amount, currency = "BDT") =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: String(currency).toUpperCase(),
      maximumFractionDigits: 2,
    }).format(Number(amount || 0));

  const createPaymentForOrder = async (orderId) => {
    const session =
      await paymentService.createCheckoutSession(orderId);

    if (!session.checkoutUrl) {
      throw new Error(
        "Stripe checkout URL was not returned."
      );
    }

    window.location.assign(session.checkoutUrl);
  };

  const startNextOrderPayment = useCallback(async () => {
    const queue = paymentQueue.get();

    if (!queue?.remainingOrderIds?.length) {
      paymentQueue.clear();
      setNextOrderPending(false);
      return;
    }

    const [nextOrderId, ...remainingOrderIds] =
      queue.remainingOrderIds;

    // Keep the next order as current before redirecting.
    paymentQueue.save({
      currentOrderId: nextOrderId,
      remainingOrderIds,
    });

    setNextOrderPending(true);

    await createPaymentForOrder(nextOrderId);
  }, []);

  const fetchPayment = useCallback(async () => {
    if (!paymentId) {
      setError("Payment reference is missing from the return URL.");
      setLoading(false);
      return;
    }

    setChecking(true);
    setError("");

    try {
      let latestPayment = null;

      for (let attempt = 0; attempt < 12; attempt += 1) {
        latestPayment =
          await paymentService.getPaymentStatus(paymentId);

        setPayment(latestPayment);

        if (
          ["completed", "refunded", "failed"].includes(
            latestPayment.status
          )
        ) {
          break;
        }

        if (attempt < 11) {
          await new Promise((resolve) =>
            setTimeout(resolve, 2000)
          );
        }
      }

      if (latestPayment?.status === "completed") {
        const queue = paymentQueue.get();

        const paidOrderId =
          latestPayment.order?._id ||
          latestPayment.order;

        if (
          queue?.currentOrderId &&
          String(queue.currentOrderId) === String(paidOrderId)
        ) {
          if (
            queue.remainingOrderIds?.length > 0 &&
            !continuationStarted.current
          ) {
            continuationStarted.current = true;

            try {
              await startNextOrderPayment();
            } catch (nextError) {
              setError(
                nextError?.response?.data?.message ||
                  nextError.message ||
                  "The next order payment could not be started."
              );
              setNextOrderPending(true);
            }
          } else {
            paymentQueue.clear();
            setNextOrderPending(false);
          }
        }
      }
    } catch (fetchError) {
      setError(
        fetchError?.response?.data?.message ||
          fetchError.message ||
          "Unable to retrieve payment status."
      );
    } finally {
      setLoading(false);
      setChecking(false);
    }
  }, [paymentId, startNextOrderPayment]);

  useEffect(() => {
    fetchPayment();
  }, [fetchPayment]);

  const handleContinueNextPayment = async () => {
    const queue = paymentQueue.get();
    const orderId = queue?.currentOrderId;

    if (!orderId) {
      setError("The next order reference could not be found.");
      return;
    }

    try {
      setError("");
      await createPaymentForOrder(orderId);
    } catch (nextError) {
      setError(
        nextError?.response?.data?.message ||
          nextError.message ||
          "Could not start the next order payment."
      );
      setNextOrderPending(true);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <LoadingSpinner
          size="large"
          label="Confirming your payment with Stripe..."
        />
      </div>
    );
  }

  const isPaid = payment?.status === "completed";
  const isFailed = payment?.status === "failed";
  const isRefunded = payment?.status === "refunded";

  return (
    <div className="min-h-[70vh] bg-transparent py-14">
      <Container size="narrow">
        <div className="rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm sm:p-10">
          {isPaid ? (
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
              <CheckCircle2 size={44} />
            </div>
          ) : isFailed || isRefunded ? (
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600">
              <XCircle size={44} />
            </div>
          ) : (
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Clock3 size={44} />
            </div>
          )}

          <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
            {isPaid
              ? "Payment Successful!"
              : isRefunded
                ? "Payment Refunded"
                : isFailed
                  ? "Payment Failed"
                  : "Payment Processing"}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            {isPaid
              ? "Stripe has confirmed your payment and GreenBasket has updated your order."
              : isRefunded
                ? "This payment has been refunded."
                : isFailed
                  ? "Your payment could not be completed. You can retry the payment."
                  : "We are waiting for secure payment confirmation from Stripe."}
          </p>

          {payment && (
            <div className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 p-5 text-left">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-green-700" size={21} />
                <span className="font-semibold text-gray-900">
                  Payment Details
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Amount</span>
                  <strong className="text-gray-900">
                    {formatPrice(payment.amount, payment.currency)}
                  </strong>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Payment Status</span>
                  <strong className="capitalize text-gray-900">
                    {payment.status}
                  </strong>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Order Number</span>
                  <strong className="text-right text-gray-900">
                    {payment.order?.orderNumber ||
                      "Available in My Orders"}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {nextOrderPending && isPaid && (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
              <p className="text-sm font-semibold text-amber-900">
                Another Store Order Is Waiting for Payment
              </p>

              <p className="mt-1 text-xs leading-5 text-amber-800">
                Your previous payment is complete. Continue to the next
                Stripe Checkout to finish paying for the remaining order.
              </p>

              <Button
                fullWidth
                className="mt-4"
                onClick={handleContinueNextPayment}
              >
                Continue Next Payment
              </Button>
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-left text-sm text-red-700">
              {error}
            </div>
          )}

          {!isPaid && !isFailed && !isRefunded && (
            <Button
              fullWidth
              variant="outline"
              className="mt-6"
              loading={checking}
              onClick={fetchPayment}
            >
              <RefreshCw size={17} />
              Check Payment Status Again
            </Button>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/orders" className="flex-1">
              <Button fullWidth leftIcon={Package}>
                My Orders
              </Button>
            </Link>

            <Link to="/shop" className="flex-1">
              <Button fullWidth variant="outline">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default PaymentSuccessPage;
