
"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Gem,
  Heart,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Discover Your Signature",
    category: "PERSONAL EXPRESSION",
    description:
      "Explore captivating fragrances selected to complement your personality, mood and individual style.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Details That Define You",
    category: "TIMELESS ACCESSORIES",
    description:
      "Find beautiful jewelry and accessories that add a distinctive finishing touch to every look.",
    icon: Gem,
  },
  {
    number: "03",
    title: "Luxury Made Personal",
    category: "A THOUGHTFUL EXPERIENCE",
    description:
      "Enjoy a personal shopping experience designed around your preferences and the details that matter.",
    icon: Heart,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f2ede4] py-28 sm:py-36">
      <div className="container">
        <div className="text-center">
          <span className="section-label">THE DAVE EXPERIENCE</span>

          <h2 className="mt-5 text-4xl leading-tight text-[#29251f] sm:text-5xl lg:text-6xl">
            Luxury is in
            <br />
            <span className="italic text-[#b8955b]">
              every detail.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#777168]">
            More than fragrances and accessories, DAVE is about
            self-expression, thoughtful choices and the confidence
            that comes with feeling exceptional.
          </p>
        </div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group relative border border-[#dfd4c4] bg-[#faf8f4] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(70,50,30,0.08)] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#d8c5a8]">
                    {item.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b8955b]/40 text-[#927344] transition-colors duration-300 group-hover:bg-[#29251f] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.3} />
                  </div>
                </div>

                <p className="mt-12 text-[9px] font-semibold tracking-[2.5px] text-[#927344]">
                  {item.category}
                </p>

                <h3 className="mt-4 font-serif text-2xl leading-snug text-[#29251f]">
                  {item.title}
                </h3>

                <p className="mt-5 text-xs leading-8 text-[#777168]">
                  {item.description}
                </p>

                <div className="mt-10 border-t border-[#e8e1d7] pt-6">
                  <span className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[2px] text-[#51412c]">
                    DAVE LUXURY COLLECTION
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
