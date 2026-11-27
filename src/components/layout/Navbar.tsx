
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Perfumes", href: "#perfumes" },
  { label: "Jewelry", href: "#jewelry" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-[#e8e1d7]/80 bg-[#faf8f4]/95 backdrop-blur-md">
      <div className="container flex h-[82px] items-center justify-between">
        <Link href="#home" className="flex flex-col leading-none">
          <span className="font-serif text-[30px] font-semibold tracking-[5px]">
            DAVE<span className="text-[#b8955b]">.</span>
          </span>
          <span className="mt-1 text-[8px] tracking-[4px] text-[#927344]">
            LUXURY COLLECTION
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#514b43] transition-colors hover:text-[#b8955b]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="#contact"
            className="flex items-center gap-2 border-b border-[#b8955b] pb-1 text-[10px] font-semibold uppercase tracking-[2px] transition-colors hover:text-[#927344]"
          >
            Discover More <ArrowUpRight size={14} />
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center text-[#29251f] md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#e8e1d7] bg-[#faf8f4] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs font-medium uppercase tracking-[2px] text-[#514b43]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
