import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Star } from "../../components/ui/icons";
import { motion } from "motion/react";
import { useState } from "react";
import toast from "react-hot-toast";

import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(price || 0));

const HomeProductCard = ({ product, index = 0 }) => {
  const image = product.images?.[0];
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const discount =
    product.discountPercentage ||
    (product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) /
            product.compareAtPrice) *
            100
        )
      : 0);

  const available = product.isAvailable ?? product.stock > 0;
  const storeName = product.store?.name || "GreenBasket Store";

  const handleAddToCart = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: `/products/${product._id}` } } });
      return;
    }

    if (user?.role !== "customer") {
      toast.error("Only customers can add products to cart.");
      return;
    }

    setAdding(true);
    try {
      await addToCart(product._id, 1);
      toast.success(`${product.name} added to cart.`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.06, 0.24),
      }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-brand-100 bg-gradient-to-b from-white to-brand-50/40 shadow-[0_10px_30px_rgb(22_101_52/0.07)] transition-shadow duration-300 hover:shadow-[0_24px_55px_rgb(22_101_52/0.18)]"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-200/40 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <Link to={`/products/${product._id}`} className="relative block">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-brand-50 to-accent-50">
          {image ? (
            <img
              src={image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50">
              <ShoppingCart size={52} className="text-brand-200" />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-md">
              {discount}% OFF
            </span>
          )}

          {!available && (
            <span className="absolute inset-x-0 bottom-0 bg-gray-900/80 py-2 text-center text-xs font-semibold text-white backdrop-blur">
              Out of stock
            </span>
          )}
        </div>
      </Link>

      <div className="relative p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-100">
            {product.category?.name || "Fresh Grocery"}
          </span>

          {product.rating && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
              <Star size={13} fill="currentColor" />
              {Number(product.rating).toFixed(1)}
            </span>
          )}
        </div>

        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-2 min-h-14 font-display text-xl font-bold leading-snug text-brand-900 transition-colors group-hover:text-brand-700">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs text-gray-500">{storeName}</p>

        <p className="mt-1 text-xs text-gray-500">
          {product.unit || "piece"}
          {product.brand ? ` • ${product.brand}` : ""}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display text-xl font-extrabold text-brand-700">
              {formatPrice(product.price)}
            </p>
            {product.compareAtPrice > product.price && (
              <p className="text-xs text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </p>
            )}
          </div>

          <span
            className={[
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1",
              available
                ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
                : "bg-red-50 text-red-600 ring-red-100",
            ].join(" ")}
          >
            <span
              className={[
                "h-1.5 w-1.5 rounded-full",
                available ? "bg-emerald-500" : "bg-red-400",
              ].join(" ")}
            />
            {available ? "In stock" : "Unavailable"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!available || adding}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingCart size={16} />
          {adding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </motion.article>
  );
};

export default HomeProductCard;
