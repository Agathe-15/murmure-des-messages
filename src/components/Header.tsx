"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SeasonToggle from "./SeasonToggle";

const NAV_LINKS = [
  { href: "/livres", label: "Livres" },
  { href: "/commander", label: "Commander" },
  { href: "/salons", label: "Salons & Ulule" },
  { href: "/apropos", label: "À propos" },
  { href: "/contact", label: "Contact" },
  { href: "/newsletter", label: "Newsletter" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "color-mix(in srgb, var(--color-bg) 95%, transparent)"
          : "transparent",
        borderBottom: scrolled ? "1px solid var(--color-border)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span
            className="font-serif font-light uppercase"
            style={{ color: "var(--color-text)", fontSize: "0.85rem", letterSpacing: "0.3em" }}
          >
            Murmure
          </span>
          <span
            className="font-serif italic"
            style={{ color: "var(--color-primary)", fontSize: "1.15rem" }}
          >
            des Messages
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-base tracking-wide transition-opacity hover:opacity-70"
              style={{
                color: "var(--color-text)",
                fontFamily: "var(--font-dm-sans, system-ui)",
                opacity: pathname === href ? 1 : 0.65,
                borderBottom: pathname === href ? "1px solid var(--color-primary)" : "none",
                paddingBottom: "2px",
                fontWeight: "500",
                letterSpacing: "0.03em",
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <SeasonToggle />
          {/* Mobile burger */}
          <button
            className="md:hidden w-11 h-11 flex flex-col justify-center items-center gap-1.5"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            <span
              className="block h-px w-5 transition-all duration-300"
              style={{
                background: "var(--color-text)",
                transform: mobileOpen ? "translateY(4px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block h-px w-5 transition-all duration-300"
              style={{
                background: "var(--color-text)",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-px w-5 transition-all duration-300"
              style={{
                background: "var(--color-text)",
                transform: mobileOpen ? "translateY(-4px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              background: "var(--color-bg)",
              borderTop: "1px solid var(--color-border)",
            }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="font-serif italic py-3 text-lg border-b"
                  style={{
                    color: pathname === href ? "var(--color-primary)" : "var(--color-text)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
