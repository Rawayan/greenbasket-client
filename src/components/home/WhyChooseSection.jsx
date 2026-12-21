import {
  BadgeCheck,
  Clock3,
  HeartHandshake,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";

import { motion } from "motion/react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Quality Products",
    description:
      "Discover carefully selected grocery products from trusted stores.",
  },
  {
    icon: Truck,
    title: "Convenient Delivery",
    description:
      "Get your everyday essentials delivered to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Shopping",
    description:
      "Shop confidently with a secure and reliable shopping experience.",
  },
  {
    icon: Wallet,
    title: "Great Value",
    description:
      "Explore competitive prices and special offers on selected items.",
  },
  {
    icon: Clock3,
    title: "Save Your Time",
    description:
      "Order your groceries online instead of spending time in stores.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focused",
    description:
      "We aim to make every grocery shopping experience simple and helpful.",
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

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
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
