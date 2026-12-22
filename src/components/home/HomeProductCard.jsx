import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "../../components/ui/icons";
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
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <Link to={`/products/${product._id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          {image ? (
            <img
              src={image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
              <ShoppingCart size={48} className="text-green-300" />
            </div>
          )}

          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
              {discount}% OFF
            </span>
          )}

          {!available && (
            <span className="absolute inset-x-0 bottom-0 bg-gray-900/75 py-2 text-center text-xs font-semibold text-white">
              Out of stock
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <p className="mb-1 text-xs font-medium text-brand-700">
          {product.category?.name || "Fresh Grocery"}
        </p>

        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-2 min-h-11 text-sm font-bold text-gray-900 transition-colors group-hover:text-brand-700">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs text-gray-500">{storeName}</p>

        <p className="mt-1 text-xs text-gray-500">
          {product.unit || "piece"}
          {product.brand ? ` • ${product.brand}` : ""}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-extrabold text-gray-900">{formatPrice(product.price)}</p>
            {product.compareAtPrice > product.price && (
              <p className="text-xs text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </p>
            )}
          </div>

          <span
            className={[
              "rounded-full px-2.5 py-1 text-[11px] font-semibold",
              available ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600",
            ].join(" ")}
          >
            {available ? "In stock" : "Unavailable"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!available || adding}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingCart size={16} />
          {adding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </motion.article>
  );
};

export default HomeProductCard;
