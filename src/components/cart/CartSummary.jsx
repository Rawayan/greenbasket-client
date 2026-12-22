import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "../../components/ui/icons";

import Button from "../ui/Button";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const CartSummary = ({
  subtotal,
  deliveryFee = 0,
  discount = 0,
  total,
  itemCount,
  checkoutDisabled = false,
}) => {
  const calculatedTotal =
    total ??
    Math.max(
      0,
      Number(subtotal) +
        Number(deliveryFee) -
        Number(discount)
    );

  return (
    <aside className="rounded-2xl border border-gray-100 bg-white p-6">
      <div className="mb-5 flex items-center gap-2">
        <ShoppingBag
          size={19}
          className="text-brand-700"
        />

        <h2 className="text-lg font-extrabold text-gray-900">
          Order Summary
        </h2>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between gap-3 text-gray-500">
          <span>Items ({itemCount})</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between gap-3 text-gray-500">
          <span>Delivery Fee</span>
          <span>{formatPrice(deliveryFee)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between gap-3 text-green-700">
            <span>Discount</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}

        <div className="h-px bg-gray-100" />

        <div className="flex justify-between gap-3 text-base font-extrabold text-gray-900">
          <span>Total</span>
          <span>{formatPrice(calculatedTotal)}</span>
        </div>
      </div>

      <Link
        to="/checkout"
        className={
          checkoutDisabled
            ? "pointer-events-none mt-6 block opacity-50"
            : "mt-6 block"
        }
        aria-disabled={checkoutDisabled}
      >
        <Button
          fullWidth
          rightIcon={ArrowRight}
          disabled={checkoutDisabled}
        >
          Proceed to Checkout
        </Button>
      </Link>

      <Link
        to="/shop"
        className="mt-4 block text-center text-sm font-semibold text-brand-700 hover:text-brand-900"
      >
        Continue Shopping
      </Link>
    </aside>
  );
};

export default CartSummary;
