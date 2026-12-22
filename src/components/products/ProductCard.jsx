import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Star, Package } from "../../components/ui/icons";
import { useState } from "react";
import toast from "react-hot-toast";

import Badge from "../ui/Badge";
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

  const categoryName =
    product.category?.name || "Grocery";

  const stock = Number(product.stock || 0);

  const available =
    product.isAvailable !== false && stock > 0;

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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl">
      <Link
        to={`/products/${product._id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-gray-50"
      >
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            <Package size={48} />
          </div>
        )}

        {discount > 0 && (
          <div className="absolute left-3 top-3">
            <Badge variant="danger">
              {discount}% OFF
            </Badge>
          </div>
        )}

        <div className="absolute right-3 top-3">
          <Badge variant={available ? "success" : "danger"}>
            {available ? "In Stock" : "Out of Stock"}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
          {categoryName}
        </p>

        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-2 min-h-12 font-bold text-gray-900 transition hover:text-brand-700">
            {product.name}
          </h3>
        </Link>

        {product.store?.name && (
          <p className="mt-1 truncate text-xs text-gray-500">
            Store: {product.store.name}
          </p>
        )}

        <p className="mt-1 text-xs text-gray-500">Unit: {product.unit || "piece"}</p>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-extrabold text-brand-800">
            {formatPrice(product.price)}
          </span>

          {product.compareAtPrice > product.price && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {product.rating && (
          <div className="mt-2 flex items-center gap-1 text-xs text-amber-500">
            <Star size={14} fill="currentColor" />
            <span className="font-semibold">{Number(product.rating).toFixed(1)}</span>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Link
            to={`/products/${product._id}`}
            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:bg-brand-50/40 hover:text-brand-700"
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
