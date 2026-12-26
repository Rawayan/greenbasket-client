import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "../../components/ui/icons";

import HomeProductCard from "./HomeProductCard";

const FeaturedProductsSection = ({ products = [] }) => {
  const featured = products.filter(
    (product) => product.isFeatured && product.stock > 0
  );

  const displayProducts = (
    featured.length > 0
      ? featured
      : products.filter((product) => product.stock > 0)
  ).slice(0, 4);

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <Sparkles size={15} />
              Handpicked for you
            </span>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              {featured.length > 0
                ? "Featured Products"
                : "Popular Picks"}
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Discover quality groceries selected for your
              everyday needs.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-900"
          >
            View all products
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {displayProducts.map((product, index) => (
            <HomeProductCard
              key={product._id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;
