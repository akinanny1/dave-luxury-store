
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const jewelry = [
  {
    name: "Golden Radiance",
    category: "TIMELESS ELEGANCE",
    description:
      "Beautifully selected jewelry pieces for effortless sophistication.",
    image: "/image/Complete-set-jewelry.jpg",
  },
  {
    name: "Pearl Allure",
    category: "CLASSIC COLLECTION",
    description:
      "Delicate details and graceful designs that never go out of style.",
    image: "/image/Complete-set-silver-jewelry.jpg",
  },
  {
    name: "Modern Luxe",
    category: "CONTEMPORARY STYLE",
    description:
      "Distinctive beaded accessories to complement your personal style.",
    image: "/image/Hand-bead-jewelry.jpg",
  },
];

export default function Jewelry() {
  return (
    <section id="jewelry" className="bg-[#faf8f4] py-28 sm:py-36">
      <div className="container">
        <div className="text-center">
          <span className="section-label">THE JEWELRY EDIT</span>

          <h2 className="mt-5 text-4xl leading-tight text-[#29251f] sm:text-5xl lg:text-6xl">
            Beauty in every
            <br />
            <span className="italic text-[#b8955b]">
              little detail.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#777168]">
            Discover carefully selected jewelry and accessories that bring
            elegance, personality and a refined finishing touch to every look.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {jewelry.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#eee6da]">
                <div className="pointer-events-none absolute inset-5 z-10 border border-white/50" />

                <Image
                  src={item.image}
                  alt={`${item.name} jewelry collection`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute bottom-8 left-8 z-20 text-[9px] font-semibold tracking-[3px] text-white drop-shadow-md">
                  0{index + 1}
                </span>
              </div>

              <div className="pt-7">
                <span className="text-[9px] font-semibold tracking-[2px] text-[#927344]">
                  {item.category}
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#29251f]">
                  {item.name}
                </h3>

                <p className="mt-3 text-xs leading-7 text-[#777168]">
                  {item.description}
                </p>

                <a
                  href={`https://wa.me/2347063385425?text=${encodeURIComponent(
                    `Hello DAVE, I would like to enquire about ${item.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-b border-[#b8955b] pb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#51412c] transition-colors hover:text-[#927344]"
                >
                  Enquire on WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
