import {
  Leaf,
  ShieldCheck,
  Truck,
  Wallet,
} from "../../components/ui/icons";

import { motion } from "motion/react";

const benefits = [
  {
    icon: Leaf,
    title: "Fresh and Quality Products",
    description:
      "Shop fresh groceries and quality essentials from trusted local stores.",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    description:
      "Get competitive prices and value-packed deals on everyday items.",
  },
  {
    icon: Truck,
    title: "Fast Home Delivery",
    description:
      "Receive your groceries quickly and conveniently at your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment System",
    description:
      "Pay with confidence through a safe and reliable checkout experience.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
            The GreenBasket difference
          </span>

          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Grocery shopping made better
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
            We bring convenience, product variety and a
            customer-focused experience together in one place.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                className="rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-100 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-brand-700">
                  <Icon size={23} />
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
