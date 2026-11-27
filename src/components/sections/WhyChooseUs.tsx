
"use client";

import { motion } from "framer-motion";
import {
  Award,
  Gem,
  Heart,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: Gem,
    number: "01",
    title: "Curated Luxury",
    description:
      "Carefully selected fragrances and accessories that reflect elegance and personal style.",
  },
  {
    icon: Award,
    number: "02",
    title: "Quality & Detail",
    description:
      "We value thoughtful selection, beautiful presentation and attention to every detail.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Timeless Appeal",
    description:
      "Discover pieces that complement your individuality and make every moment memorable.",
  },
  {
    icon: Heart,
    number: "04",
    title: "Personal Experience",
    description:
      "Enjoy a more personal shopping experience with friendly assistance and direct enquiries.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#f2ede4] py-28 sm:py-36">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">THE DAVE DIFFERENCE</span>

          <h2 className="mt-5 text-4xl leading-tight text-[#29251f] sm:text-5xl lg:text-6xl">
            Luxury with
            <br />
            <span className="italic text-[#b8955b]">a personal touch.</span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#777168]">
            More than beautiful products, DAVE is about discovering pieces
            that make you feel confident, distinctive and effortlessly elegant.
          </p>
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border-t border-[#b8955b]/40 pt-8"
              >
                <div className="flex items-center justify-between">
                  <Icon size={25} strokeWidth={1.3} className="text-[#927344]" />
                  <span className="text-[10px] tracking-[2px] text-[#b8955b]">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-2xl text-[#29251f]">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-[#777168]">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
