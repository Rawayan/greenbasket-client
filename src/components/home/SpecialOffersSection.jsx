import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BadgePercent } from "../../components/ui/icons";
import { useState } from "react";
import toast from "react-hot-toast";

import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(Number(price || 0));

const SpecialOffersSection = ({ products = [] }) => {
  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [addingId, setAddingId] = useState(null);
  const navigate = useNavigate();

  const offers = products
    .filter(
      (product) =>
        product.stock > 0 &&
        product.compareAtPrice &&
        product.compareAtPrice > product.price
    )
    .sort((a, b) => {
      const discountA =
        (a.discountPercentage || 0);
      const discountB =
        (b.discountPercentage || 0);

      return discountB - discountA;
    })
    .slice(0, 4);

  if (offers.length === 0) {
    return null;
  }

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: { pathname: `/products/${product._id}` } },
      });
      return;
    }
    if (user?.role !== "customer") {
      toast.error("Only customers can add products to cart.");
      return;
    }
    setAddingId(product._id);
    try {
      await addToCart(product._id, 1);
      toast.success(`${product.name} added to cart.`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add to cart.");
    } finally {
      setAddingId(null);
    }
  };

  return (
    <section className="bg-orange-50/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-orange-700">
              <BadgePercent size={16} />
              Limited-time savings
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Special Offers
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Get more value from your grocery basket with selected discounted products.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 transition hover:text-orange-900"
          >
            Explore deals
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {offers.map((product) => {
            const image = product.images?.[0];
            const discount = product.discountPercentage || 0;
            const available = product.isAvailable ?? product.stock > 0;
            return (
              <article key={product._id} className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
                <Link to={`/products/${product._id}`} className="block">
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    {image ? (
                      <img src={image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-orange-50 text-orange-300"><BadgePercent size={40} /></div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">{discount}% OFF</span>
                  </div>
                </Link>
                <div className="p-4">
                  <p className="text-xs font-medium text-brand-700">{product.category?.name || "Fresh Grocery"}</p>
                  <h3 className="mt-1 line-clamp-2 min-h-11 text-sm font-bold text-gray-900">{product.name}</h3>
                  <p className="mt-1 text-xs text-gray-500">{product.store?.name || "GreenBasket Store"}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <p className="font-extrabold text-gray-900">{formatPrice(product.price)}</p>
                    {product.compareAtPrice > product.price && (
                      <p className="text-xs text-gray-400 line-through">{formatPrice(product.compareAtPrice)}</p>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{product.unit || "piece"}</p>
                  <div className="mt-4 flex gap-2">
                    <Link to={`/products/${product._id}`} className="inline-flex flex-1 items-center justify-center rounded-xl border border-orange-200 px-3 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-50">
                      Shop Now
                    </Link>
                    <button type="button" onClick={() => handleAddToCart(product)} disabled={!available || addingId === product._id} className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-50">
                      {addingId === product._id ? "Adding..." : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffersSection;
