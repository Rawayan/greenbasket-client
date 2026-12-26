import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Star, Package } from "../../components/ui/icons";
import { useState } from "react";
import toast from "react-hot-toast";

import Button from "../ui/Button";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const ProductCard = ({ product }) => {
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const image =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image ||
    "";

  const categoryName = product.category?.name || "Grocery";

  const stock = Number(product.stock || 0);

  const available = product.isAvailable !== false && stock > 0;

  const discount =
    Number(product.discountPercentage) ||
    (product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) /
            product.compareAtPrice) *
            100
        )
      : 0);

  const handleAddToCart = async () => {
    if (!user) {
      toast("Please log in to add items to your cart.");
      navigate("/login", {
        state: { from: { pathname: location.pathname, search: location.search } },
      });
      return;
    }

    if (user.role !== "customer") {
      toast.error("Only customer accounts can add items to cart.");
      return;
    }

    if (!available || adding) return;

    setAdding(true);

    try {
      await addToCart(product._id, 1);
      toast.success(`${product.name} added to cart.`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to add this product to cart."
      );
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-100 bg-gradient-to-b from-white to-brand-50/40 shadow-[0_10px_30px_rgb(22_101_52/0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-[0_24px_55px_rgb(22_101_52/0.18)]">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-200/40 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />

      <Link
        to={`/products/${product._id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 to-accent-50"
      >
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand-200">
            <Package size={48} />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {discount > 0 && (
            <span className="inline-flex items-center rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-md">
              {discount}% OFF
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3">
          <span
            className={[
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-md backdrop-blur",
              available
                ? "bg-white/85 text-emerald-700"
                : "bg-gray-900/80 text-white",
            ].join(" ")}
          >
            <span
              className={[
                "h-1.5 w-1.5 rounded-full",
                available ? "bg-emerald-500" : "bg-red-400",
              ].join(" ")}
            />
            {available ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </Link>

      <div className="relative flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-100">
            {categoryName}
          </span>

          {product.rating && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
              <Star size={13} fill="currentColor" />
              {Number(product.rating).toFixed(1)}
            </span>
          )}
        </div>

        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-2 min-h-14 font-display text-xl font-bold leading-snug text-brand-900 transition hover:text-brand-700">
            {product.name}
          </h3>
        </Link>

        {product.store?.name && (
          <p className="mt-1.5 truncate text-xs text-gray-500">
            by {product.store.name}
          </p>
        )}

        <p className="mt-1 text-xs text-gray-500">
          Unit: {product.unit || "piece"}
        </p>

        <div className="mt-4 flex flex-wrap items-end gap-2">
          <span className="font-display text-2xl font-extrabold text-brand-700">
            {formatPrice(product.price)}
          </span>

          {product.compareAtPrice > product.price && (
            <span className="pb-1 text-sm text-gray-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <Link
            to={`/products/${product._id}`}
            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-brand-100 bg-white px-3 py-2 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
          >
            View Details
          </Link>
          <Button
            fullWidth
            size="md"
            disabled={!available || adding}
            loading={adding}
            leftIcon={ShoppingCart}
            onClick={handleAddToCart}
            className="shadow-sm"
          >
            {available ? "Add to Cart" : "Unavailable"}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
