import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ShoppingBasket } from "../../components/ui/icons";
import { Link } from "react-router-dom";

const slides = [
  {
    eyebrow: "FRESHNESS DELIVERED",
    title: "Fresh groceries, delivered to your door.",
    description:
      "Discover fresh fruits, vegetables and everyday essentials from trusted local stores.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=85",
    background: "from-green-950 via-green-900 to-emerald-800",
    button: "Start Shopping",
  },
  {
    eyebrow: "GOOD FOOD, BETTER DAYS",
    title: "Healthy choices for your whole family.",
    description:
      "Shop quality ingredients and bring wholesome goodness to every meal.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&q=85",
    background: "from-emerald-950 via-green-900 to-teal-800",
    button: "Explore Products",
  },
  {
    eyebrow: "SMARTER GROCERY SHOPPING",
    title: "Everything you need, all in one basket.",
    description:
      "Enjoy convenient grocery shopping with products from stores you can trust.",
    image:
      "https://images.unsplash.com/photo-1543168256-418811576931?w=1400&q=85",
    background: "from-lime-950 via-green-900 to-green-800",
    button: "Browse Categories",
  },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = window.setInterval(nextSlide, 6000);

    return () => window.clearInterval(interval);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section className="relative overflow-hidden bg-gray-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={`relative min-h-[560px] bg-gradient-to-br ${slide.background} lg:min-h-[640px]`}
        >
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt="Fresh grocery selection"
              className="h-full w-full object-cover opacity-35"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/85 to-green-950/20" />
          </div>

          <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:min-h-[640px] lg:px-8">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.15em] text-green-100 backdrop-blur-sm">
                  <ShoppingBasket size={15} />
                  {slide.eyebrow}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="mt-7 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl"
              >
                {slide.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-6 max-w-xl text-base leading-8 text-green-50/85 sm:text-lg"
              >
                {slide.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold !text-green-900 shadow-lg transition hover:-translate-y-1 hover:bg-green-50"
                >
                  {slide.button}
                  <ArrowRight size={18} className="text-green-900" />
                </Link>

                <Link
                  to="/shop"
                  className="inline-flex items-center rounded-xl border-2 border-white/80 bg-white/10 px-7 py-4 text-sm font-bold !text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Discover More
                </Link>
              </motion.div>

              <div className="mt-12 flex items-center gap-3">
                {slides.map((item, index) => (
                  <button
                    key={item.eyebrow}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={
                      activeSlide === index ? "true" : undefined
                    }
                    className={[
                      "h-1.5 rounded-full transition-all duration-300",
                      activeSlide === index
                        ? "w-10 bg-white"
                        : "w-5 bg-white/40 hover:bg-white/70",
                    ].join(" ")}
                  />
                ))}

                <div className="ml-auto flex gap-2">
                  <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous slide"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;
