import { ArrowRight, Leaf } from "../../components/ui/icons";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const HomePromoBanner = () => {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-green-950 via-green-800 to-emerald-700 px-6 py-12 sm:px-12 sm:py-16"
      >
        <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

        <div className="absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-lime-400/10 blur-2xl" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-100">
            <Leaf size={15} />
            Fresh choices start here
          </span>

          <h2 className="mt-6 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Make your everyday shopping simpler.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-green-50/80 sm:text-base">
            Explore grocery essentials, discover new products
            and build your basket with GreenBasket.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-green-900 transition hover:-translate-y-1 hover:bg-green-50"
          >
            Explore the Shop
            <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default HomePromoBanner;
