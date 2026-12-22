import { Link } from "react-router-dom";
import { ArrowUpRight } from "../../components/ui/icons";
import { motion } from "motion/react";

const categoryIcons = [
  { keyword: "fruit", src: "/fruits.png" },
  { keyword: "vegetable", src: "/vegetable.png" },
  { keyword: "veg", src: "/vegetable.png" },
  { keyword: "dairy", src: "/dairy-products.png" },
  { keyword: "milk", src: "/dairy-products.png" },
  { keyword: "egg", src: "/dairy-products.png" },
  { keyword: "protein", src: "/proteins.png" },
  { keyword: "meat", src: "/proteins.png" },
  { keyword: "fish", src: "/proteins.png" },
  { keyword: "chicken", src: "/proteins.png" },
  { keyword: "bakery", src: "/bakery.png" },
  { keyword: "bread", src: "/bakery.png" },
  { keyword: "drink", src: "/soft-drink.png" },
  { keyword: "beverage", src: "/soft-drink.png" },
  { keyword: "juice", src: "/soft-drink.png" },
  { keyword: "snack", src: "/soft-drink.png" },
  { keyword: "grocery", src: "/shopping-basket.png" },
];

const getCategoryIcon = (name = "") => {
  const normalized = name.toLowerCase();
  const match = categoryIcons.find(({ keyword }) => normalized.includes(keyword));
  return match?.src || "/shopping-basket.png";
};

const CategoryCard = ({ category, index = 0 }) => {
  const iconSrc = getCategoryIcon(category.name);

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
        className="group flex h-full flex-col items-center rounded-3xl border border-gray-100/80 bg-white p-5 text-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-green-200 hover:shadow-[0_16px_40px_rgba(22,101,52,0.10)] sm:p-6"
      >
        <div className="relative mb-4 flex aspect-square w-full max-w-[7.5rem] items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-green-50 via-white to-emerald-50 p-4 ring-1 ring-green-100/80 shadow-inner transition-all duration-300 group-hover:scale-[1.03] group-hover:from-green-100/80 group-hover:to-emerald-50">
          <div className="absolute inset-0 rounded-[1.75rem] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_60%)]" />
          <img
            src={iconSrc}
            alt={category.name}
            loading="lazy"
            className="relative z-10 h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.12)] transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <h3 className="text-sm font-bold tracking-tight text-gray-800 transition-colors group-hover:text-brand-700 sm:text-[15px]">
          {category.name}
        </h3>

        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-[11px] font-semibold text-brand-700 transition-colors group-hover:bg-green-100">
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
