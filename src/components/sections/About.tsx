
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#faf8f4] py-28 sm:py-36"
    >
      <div className="container">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Luxury product photograph */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[500px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#eee5d8]">
              <Image
                src="/image/Her-confession-perfume.jpg"
                alt="Her Confession luxury fragrance from DAVE"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-5 border border-white/60" />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/55 to-transparent px-8 pb-10 pt-24">
                <p className="font-serif text-3xl italic text-white">
                  The art of elegance
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[3px] text-white/80">
                  DAVE Luxury Collection
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-5 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#b8955b]/40 bg-[#faf8f4] shadow-lg sm:-right-9">
              <Sparkles size={20} className="text-[#b8955b]" />
              <span className="mt-2 text-[8px] uppercase tracking-[2px] text-[#927344]">
                Timeless
              </span>
              <span className="text-[8px] uppercase tracking-[2px] text-[#927344]">
                Beauty
              </span>
            </div>
          </motion.div>

          {/* Brand story */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <span className="section-label">DISCOVER DAVE</span>

            <h2 className="mt-6 text-4xl leading-[1.2] tracking-[-1px] text-[#29251f] sm:text-5xl lg:text-[58px]">
              More than luxury.
              <br />
              <span className="italic text-[#b8955b]">
                It's a statement.
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#777168]">
              At DAVE, we believe that true elegance lives in the details.
              From captivating fragrances to beautifully selected jewelry,
              every piece is an opportunity to express your individuality.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#777168]">
              Our collection celebrates confidence, sophistication and
              personal style. Whether you're discovering your signature
              scent or choosing an accessory for a special moment, DAVE
              brings a touch of distinction to everyday living.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="#perfumes" className="luxury-button">
                Explore Our Collection
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-[#e8e1d7] pt-8">
              <div>
                <h3 className="font-serif text-2xl text-[#927344]">
                  Elegance
                </h3>
                <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#777168]">
                  In every detail
                </p>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-[#927344]">
                  Identity
                </h3>
                <p className="mt-2 text-[10px] uppercase tracking-[2px] text-[#777168]">
                  Made to express you
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
