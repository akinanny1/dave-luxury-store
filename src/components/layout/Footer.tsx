
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Mail,
  MessageCircle,
} from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Perfumes", href: "#perfumes" },
  { label: "Jewelry", href: "#jewelry" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#211e19] text-white">
      <div className="container py-16 sm:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#home" className="inline-block">
              <span className="font-serif text-4xl tracking-[6px]">
                DAVE<span className="text-[#d5b77d]">.</span>
              </span>

              <span className="mt-2 block text-[8px] tracking-[4px] text-[#c6b58e]">
                LUXURY COLLECTION
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-xs leading-8 text-[#b9ad9b]">
              Discover a world of captivating fragrances and timeless
              jewelry. Experience elegance in every detail with DAVE.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[3px] text-[#d5b77d]">
              Explore
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-fit text-xs text-[#b9ad9b] transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact and Social */}
          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[3px] text-[#d5b77d]">
              Get in Touch
            </h3>

            <div className="mt-7 flex flex-col gap-5">
              <a
                href="https://wa.me/2347063385425"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-xs text-[#b9ad9b] transition-colors hover:text-white"
              >
                <MessageCircle size={16} />
                WhatsApp
                <ArrowUpRight size={12} />
              </a>

              <a
                href="mailto:oluwobusayomiaanu@gmail.com"
                className="flex items-center gap-3 text-xs text-[#b9ad9b] transition-colors hover:text-white"
              >
                <Mail size={16} />
                Send us an email
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="mt-7 flex gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/20 transition-colors hover:border-[#d5b77d] hover:text-[#d5b77d]"
              >
<Camera size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] tracking-[1px] text-[#948a7b]">
            © 2026 DAVE Luxury Collection. All rights reserved.
          </p>

          <Link
            href="#home"
            className="text-[9px] uppercase tracking-[2px] text-[#d5b77d] transition-colors hover:text-white"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
