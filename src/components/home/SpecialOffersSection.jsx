import { Link } from "react-router-dom";
import { ArrowRight, BadgePercent } from "lucide-react";

import HomeProductCard from "./HomeProductCard";

const SpecialOffersSection = ({ products = [] }) => {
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
              Get more value from your grocery basket with
              selected discounted products.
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

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {offers.map((product, index) => (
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

export default SpecialOffersSection;
