
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[780px] items-center overflow-hidden bg-[#f2ede4] pt-[82px]"
    >
      {/* Decorative background */}
      <div className="absolute -right-32 top-20 h-[500px] w-[500px] rounded-full border border-[#b8955b]/15" />
      <div className="absolute -right-16 top-36 h-[380px] w-[380px] rounded-full border border-[#b8955b]/20" />

      <div className="container relative z-10 grid items-center gap-12 py-20 lg:grid-cols-2">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-xl"
        >
          <span className="section-label">
            THE ART OF REFINED LIVING
          </span>

          <h1 className="mt-7 text-[52px] leading-[1.12] tracking-[-1.5px] text-[#29251f] sm:text-[64px] lg:text-[76px]">
            Elegance is
            <br />
            an <span className="italic text-[#b8955b]">experience.</span>
          </h1>

          <p className="mt-7 max-w-md text-[14px] leading-8 text-[#777168]">
            Discover a world where captivating fragrances meet timeless
            jewelry. Thoughtfully selected luxury pieces designed to make
            every moment unforgettable.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="#perfumes" className="luxury-button">
              Explore Collection <ArrowRight size={15} />
            </Link>

            <Link href="#about" className="outline-button">
              Our Story
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-5">
            <div className="h-px w-12 bg-[#b8955b]" />
            <span className="text-[10px] uppercase tracking-[3px] text-[#777168]">
              A signature of distinction
            </span>
          </div>
        </motion.div>

        {/* Luxury perfume product image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="relative mx-auto flex h-[460px] w-full max-w-[480px] items-center justify-center sm:h-[540px]"
        >
          <div className="absolute h-[360px] w-[360px] rounded-full bg-[#d9c6a7]/30 blur-3xl sm:h-[440px] sm:w-[440px]" />

          <div className="relative h-full w-full overflow-hidden rounded-[48%]">
            <Image
              src="/image/Element-perfume.jpg"
              alt="Luxury perfume selected by DAVE"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-contain drop-shadow-[0_25px_35px_rgba(80,60,35,0.2)]"
            />
          </div>

          <div className="absolute bottom-4 right-0 max-w-[150px] border-l border-[#b8955b] bg-[#faf8f4]/80 pl-4">
            <p className="font-serif text-lg italic text-[#51412c]">
              Crafted for distinction
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-[2px] text-[#927344]">
              DAVE Luxury
            </p>
          </div>
        </motion.div>
      </div>

      <Link
        href="#about"
        aria-label="Scroll to discover more"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] uppercase tracking-[3px] text-[#777168] md:flex"
      >
        Scroll to discover <ArrowDown size={14} />
      </Link>
    </section>
  );
}
