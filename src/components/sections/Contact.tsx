
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#29251f] py-28 text-white sm:py-36"
    >
      <div className="absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full border border-[#b8955b]/20" />
      <div className="absolute -right-16 -top-16 h-[270px] w-[270px] rounded-full border border-[#b8955b]/20" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full border border-[#b8955b]/10" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Sparkles
            size={25}
            strokeWidth={1.2}
            className="mx-auto text-[#d5b77d]"
          />

          <span className="mt-6 block text-[10px] font-semibold tracking-[4px] text-[#d5b77d]">
            LET'S CONNECT
          </span>

          <h2 className="mt-7 font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Your next favourite
            <br />
            <span className="italic text-[#d5b77d]">is waiting.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[#d0c8bb]">
            Have a question about our fragrances or jewelry collection?
            We'd love to hear from you. Reach out and let us help you discover
            something exceptional.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
            <a
              href="https://wa.me/2347063385425?text=Hello%20DAVE%2C%20I%20would%20like%20to%20make%20an%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#d5b77d] px-8 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-[#29251f] transition-all duration-300 hover:bg-white hover:-translate-y-1"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
              <ArrowUpRight size={15} />
            </a>

            <a
              href="mailto:oluwobusayomiaanu@gmail.com?subject=DAVE%20Luxury%20Enquiry"
              className="inline-flex items-center justify-center gap-3 border border-white/30 px-8 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#d5b77d] hover:text-[#d5b77d]"
            >
              <Mail size={17} />
              Send an Email
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="mt-20 border-t border-white/15 pt-10">
            <p className="text-[9px] uppercase tracking-[3px] text-[#b9ad9b]">
              A signature of distinction
            </p>

            <p className="mt-4 font-serif text-2xl tracking-[5px]">
              DAVE<span className="text-[#d5b77d]">.</span>
            </p>

            <p className="mt-3 text-[10px] tracking-[2px] text-[#b9ad9b]">
              LUXURY COLLECTION
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
