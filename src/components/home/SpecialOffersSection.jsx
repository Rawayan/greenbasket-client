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

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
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
              <article key={product._id} className="group relative overflow-hidden rounded-[1.75rem] border border-brand-100 bg-gradient-to-b from-white to-brand-50/40 shadow-[0_10px_30px_rgb(22_101_52/0.10)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_rgb(22_101_52/0.18)]">
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-200/40 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <Link to={`/products/${product._id}`} className="relative block">
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-brand-50 to-accent-50">
                    {image ? (
                      <img src={image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50 text-brand-200"><BadgePercent size={44} /></div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-md">{discount}% OFF</span>
                  </div>
                </Link>
                <div className="relative p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-100">{product.category?.name || "Fresh Grocery"}</span>
                  </div>
                  <h3 className="line-clamp-2 min-h-14 font-display text-xl font-bold leading-snug text-brand-900 transition-colors group-hover:text-brand-700">{product.name}</h3>
                  <p className="mt-1.5 text-xs text-gray-500">{product.store?.name || "GreenBasket Store"}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <p className="font-display text-xl font-extrabold text-brand-700">{formatPrice(product.price)}</p>
                    {product.compareAtPrice > product.price && (
                      <p className="text-xs text-gray-400 line-through">{formatPrice(product.compareAtPrice)}</p>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{product.unit || "piece"}</p>
                  <div className="mt-4 flex gap-2">
                    <Link to={`/products/${product._id}`} className="inline-flex flex-1 items-center justify-center rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50">
                      Shop Now
                    </Link>
                    <button type="button" onClick={() => handleAddToCart(product)} disabled={!available || addingId === product._id} className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand-700 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-50">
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
