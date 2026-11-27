
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const perfumes = [
  {
    name: "Golden Essence",
    category: "SIGNATURE COLLECTION",
    description:
      "A captivating fragrance with a warm, sophisticated character.",
    image: "/image/Element-perfume.jpg",
    background: "from-[#e9d8bd] via-[#c9a779] to-[#927344]",
  },
  {
    name: "Royal Oud",
    category: "EXCLUSIVE COLLECTION",
    description:
      "A rich and memorable scent inspired by timeless elegance.",
    image: "/image/Nine-pm-perfume.jpg",
    background: "from-[#d9cbb8] via-[#a88d6b] to-[#66513b]",
  },
  {
    name: "Velvet Bloom",
    category: "LUXURY COLLECTION",
    description:
      "A graceful fragrance that leaves a beautiful impression.",
    image: "/image/Marshmallow-blush-perfume.jpg",
    background: "from-[#f0dfd8] via-[#d4b5a9] to-[#a77e72]",
  },
];

export default function Perfumes() {
  return (
    <section id="perfumes" className="bg-[#f2ede4] py-28 sm:py-36">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="section-label">THE FRAGRANCE EDIT</span>

            <h2 className="mt-5 max-w-2xl text-4xl leading-tight text-[#29251f] sm:text-5xl lg:text-6xl">
              Discover your
              <br />
              <span className="italic text-[#b8955b]">
                signature scent.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-[#777168]">
            Explore fragrances selected to express personality, confidence
            and timeless sophistication.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {perfumes.map((perfume, index) => (
            <motion.article
              key={perfume.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <div
                className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-gradient-to-br ${perfume.background}`}
              >
                <div className="pointer-events-none absolute inset-5 z-10 border border-white/40" />

                <Image
                  src={perfume.image}
                  alt={`${perfume.name} perfume`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute bottom-8 left-8 z-20 text-[9px] font-semibold tracking-[3px] text-white drop-shadow-md">
                  0{index + 1}
                </span>
              </div>

              <div className="pt-7">
                <span className="text-[9px] font-semibold tracking-[2px] text-[#927344]">
                  {perfume.category}
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#29251f]">
                  {perfume.name}
                </h3>

                <p className="mt-3 text-xs leading-7 text-[#777168]">
                  {perfume.description}
                </p>

                <a
                  href={`https://wa.me/2347063385425?text=${encodeURIComponent(
                    `Hello DAVE, I would like to enquire about ${perfume.name}.`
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
