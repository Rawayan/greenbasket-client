import { Link } from "react-router-dom";
import { ArrowUpRight, ShoppingBasket } from "lucide-react";
import { motion } from "motion/react";

const categoryEmojis = [
  { keyword: "fruit", emoji: "🍎" },
  { keyword: "vegetable", emoji: "🥦" },
  { keyword: "meat", emoji: "🥩" },
  { keyword: "fish", emoji: "🐟" },
  { keyword: "dairy", emoji: "🥛" },
  { keyword: "milk", emoji: "🥛" },
  { keyword: "bakery", emoji: "🍞" },
  { keyword: "drink", emoji: "🥤" },
  { keyword: "snack", emoji: "🍿" },
  { keyword: "rice", emoji: "🍚" },
];

const getCategoryEmoji = (name = "") => {
  const normalized = name.toLowerCase();

  const match = categoryEmojis.find(({ keyword }) =>
    normalized.includes(keyword)
  );

  return match?.emoji || "🛒";
};

const CategoryCard = ({ category, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.05, 0.2),
      }}
    >
      <Link
        to={`/shop?category=${category._id}`}
        className="group flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg sm:p-5"
      >
        <div className="relative mb-4 flex aspect-square w-full max-w-28 items-center justify-center overflow-hidden rounded-full bg-green-50 transition-colors group-hover:bg-green-100">
          {category.image ? (
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <span className="text-4xl">
              {getCategoryEmoji(category.name)}
            </span>
          )}
        </div>

        <h3 className="text-sm font-bold text-gray-800 transition-colors group-hover:text-brand-700">
          {category.name}
        </h3>

        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
          Explore
          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
