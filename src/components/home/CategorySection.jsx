import { Link } from "react-router-dom";
import { ArrowRight, LayoutGrid } from "../../components/ui/icons";

import CategoryCard from "./CategoryCard";

const CategorySection = ({ categories = [] }) => {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <LayoutGrid size={15} />
              Explore our collection
            </span>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Shop by Category
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Find exactly what you need from our grocery
              categories.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-900"
          >
            All categories
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
          {categories.slice(0, 6).map((category, index) => (
            <CategoryCard
              key={category._id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
