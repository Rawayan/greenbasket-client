import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "../../components/ui/icons";
import toast from "react-hot-toast";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";

import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";

import { useCart } from "../../contexts/CartContext";

const CartPage = () => {
  const {
    items,
    subtotal,
    itemCount,
    loading,
    cartActionLoading,
    updateQuantity,
    removeItem,
  } = useCart();

  const handleQuantityChange = async (productId, quantity) => {
    try {
      await updateQuantity(productId, quantity);
      toast.success("Cart quantity updated.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update cart quantity."
      );
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeItem(productId);
      toast.success("Product removed from cart.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to remove product."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner
          size="large"
          label="Loading your cart..."
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent py-10 sm:py-14">
      <Container>
        <Link
          to="/shop"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand-700"
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
            <ShoppingCart size={24} />
          </div>

          <div>
            <h1 className="font-display text-3xl font-semibold text-gray-900">
              My Shopping Cart
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              {itemCount} item(s) in your cart
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl bg-white p-8">
            <EmptyState
              title="Your cart is empty"
              description="You haven't added any groceries yet. Explore our marketplace and find something fresh."
              action={
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white hover:bg-brand-800"
                >
                  <ShoppingCart size={17} />
                  Start Shopping
                </Link>
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_350px]">
            <section className="space-y-4">
              {items.map((item) => {
                const productId =
                  typeof item.product === "string"
                    ? item.product
                    : item.product?._id || item.productId;

                return (
                  <CartItem
                    key={productId}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                    disabled={cartActionLoading}
                  />
                );
              })}
            </section>

            <div className="lg:sticky lg:top-24">
              <CartSummary
                subtotal={subtotal}
                itemCount={itemCount}
                checkoutDisabled={
                  cartActionLoading || items.length === 0
                }
              />

              <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                Final delivery fee and order total will be
                calculated by the server during checkout.
              </p>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default CartPage;
