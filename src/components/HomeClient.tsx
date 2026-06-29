"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import BookCard from "./BookCard";
import NewsletterSubscribeForm from "./NewsletterSubscribeForm";
import type { Product } from "@/lib/products";

interface HomeClientProps {
  featured: Product | null | undefined;
  books: Product[];
}

/* ── Fade-up variant reused across sections ── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15 },
  }),
};

export default function HomeClient({ featured, books }: HomeClientProps) {
  const previewBooks = books.filter((b) => !b.featured).slice(0, 3);

  return (
    <>
      <HeroSection />
      {featured && <FeaturedSection product={featured} />}
      {previewBooks.length > 0 && <BooksPreviewSection books={previewBooks} />}
      <ComingSoonSection />
      <NewsletterSection />
    </>
  );
}

/* ═══════════════════════════════════════════
   HERO
═══════════════════════════════════════════ */
function HeroSection() {
  const words = ["Murmure", "des", "Messages"];

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, color-mix(in srgb, var(--color-primary) 20%, transparent), transparent 70%), var(--color-bg)",
        }}
      />

      {/* Decorative top line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-32 left-1/2 -translate-x-1/2 h-px w-24"
        style={{ background: "var(--color-primary)", transformOrigin: "center" }}
      />

      {/* Subtitle label */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="text-xs tracking-[0.4em] uppercase mb-8"
        style={{
          color: "var(--color-primary)",
          fontFamily: "var(--font-dm-sans, system-ui)",
        }}
      >
        Dark romance · Romantasy
      </motion.p>

      {/* Title */}
      <h1
        className="font-serif font-light leading-none mb-6"
        style={{ fontSize: "clamp(3rem, 10vw, 7rem)", color: "var(--color-text)" }}
      >
        {words.map((word, i) => (
          <motion.span
            key={word}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={i + 1}
            className="inline-block mr-[0.25em] last:mr-0"
          >
            {word}
          </motion.span>
        ))}
      </h1>

      {/* Tagline */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={4}
        className="font-serif italic max-w-md leading-relaxed mb-10"
        style={{
          color: "var(--color-muted)",
          fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
        }}
      >
        Des histoires qui murmurent à votre âme
      </motion.p>

      {/* Signature */}
      <motion.span
        initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 1, duration: 1.2, type: "spring", bounce: 0.3 }}
        className="font-signature block mb-14"
        style={{ color: "var(--color-primary)", fontSize: "clamp(3rem, 6vw, 4.5rem)" }}
      >
        cm
      </motion.span>

      {/* CTAs */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={6}
        className="flex flex-wrap gap-4 justify-center"
      >
        <Link href="/livres" className="btn-primary">
          Découvrir les livres
        </Link>
        <Link href="/commander" className="btn-outline">
          Commander
        </Link>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-10"
          style={{ background: "var(--color-primary)", opacity: 0.5 }}
        />
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FEATURED BOOK
═══════════════════════════════════════════ */
function FeaturedSection({ product }: { product: Product }) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            À la une
          </p>
          <div className="section-divider">✦ ✦ ✦</div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Cover */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <div
              className="absolute inset-0 rounded-sm -rotate-2 scale-95"
              style={{
                background: "var(--color-secondary)",
                boxShadow: "0 20px 60px color-mix(in srgb, var(--color-primary) 20%, transparent)",
              }}
            />
            <div
              className="relative aspect-[2/3] rounded-sm overflow-hidden shadow-2xl"
              style={{ background: "var(--color-secondary)" }}
            >
              {product.cover_image ? (
                <Image
                  src={product.cover_image}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <FeaturedPlaceholder product={product} />
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="flex flex-col gap-6"
          >
            {product.series && (
              <p
                className="text-xs tracking-[0.35em] uppercase"
                style={{
                  color: "var(--color-primary)",
                  fontFamily: "var(--font-dm-sans, system-ui)",
                }}
              >
                {product.series}
                {product.tome ? ` — Tome ${product.tome}` : ""}
              </p>
            )}

            <h2
              className="font-serif font-light leading-tight"
              style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "var(--color-text)" }}
            >
              {product.title}
            </h2>

            {product.description && (
              <p
                className="leading-relaxed"
                style={{
                  color: "var(--color-muted)",
                  fontFamily: "var(--font-dm-sans, system-ui)",
                  fontSize: "0.95rem",
                }}
              >
                {product.description}
              </p>
            )}

            <p
              className="font-serif italic"
              style={{ color: "var(--color-text)", fontSize: "1.4rem" }}
            >
              {product.price.toFixed(2)} €
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/commander" className="btn-primary">
                Commander directement
              </Link>
              {product.amazon_url && (
                <a
                  href={product.amazon_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Disponible sur Amazon
                </a>
              )}
            </div>

            <p
              className="text-xs"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
            >
              Livraison France & Canada · Dédicace sur demande
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturedPlaceholder({ product }: { product: Product }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
      style={{
        background:
          "linear-gradient(160deg, var(--color-secondary) 0%, color-mix(in srgb, var(--color-primary) 60%, var(--color-secondary)) 100%)",
      }}
    >
      <div className="w-px h-16 mb-6" style={{ background: "color-mix(in srgb, var(--color-bg) 40%, transparent)" }} />
      {product.series && (
        <p
          className="text-xs tracking-widest uppercase mb-4"
          style={{ color: "color-mix(in srgb, var(--color-bg) 70%, transparent)", fontFamily: "var(--font-dm-sans, system-ui)" }}
        >
          {product.series}{product.tome ? ` · ${product.tome}` : ""}
        </p>
      )}
      <p className="font-serif italic" style={{ color: "var(--color-bg)", fontSize: "1.5rem", lineHeight: 1.3 }}>
        {product.title}
      </p>
      <div className="w-px h-16 mt-6" style={{ background: "color-mix(in srgb, var(--color-bg) 40%, transparent)" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════
   BOOKS PREVIEW
═══════════════════════════════════════════ */
function BooksPreviewSection({ books }: { books: Product[] }) {
  return (
    <section className="py-24 px-6" style={{ background: "color-mix(in srgb, var(--color-secondary) 15%, var(--color-bg))" }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            La série
          </p>
          <h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "var(--color-text)" }}
          >
            L&apos;Ascension de l&apos;Héritière
          </h2>
          <div className="section-divider mt-4">✦ ✦ ✦</div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {books.map((book, i) => (
            <BookCard key={book.id} {...book} index={i} />
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/livres" className="btn-outline">
            Voir tous les livres →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   COMING SOON
═══════════════════════════════════════════ */
function ComingSoonSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            Prochainement
          </p>
          <h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "var(--color-text)" }}
          >
            Un nouveau monde vous attend
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-lg mx-auto card-season rounded-sm p-8 text-center"
        >
          {/* Placeholder cover */}
          <div
            className="w-40 mx-auto aspect-[2/3] rounded-sm mb-6 flex items-center justify-center"
            style={{
              background: "linear-gradient(160deg, var(--color-secondary), var(--color-accent))",
              boxShadow: "0 8px 30px color-mix(in srgb, var(--color-primary) 15%, transparent)",
            }}
          >
            <p className="font-serif italic text-sm text-center px-3" style={{ color: "var(--color-text)" }}>
              L&apos;Académie<br />Heredes
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-4">
            <span
              className="text-xs px-3 py-1 rounded-full"
              style={{
                background: "color-mix(in srgb, var(--color-primary) 15%, transparent)",
                color: "var(--color-primary)",
                fontFamily: "var(--font-dm-sans, system-ui)",
              }}
            >
              Romantasy
            </span>
            <span
              className="text-xs px-3 py-1 rounded-full"
              style={{
                background: "color-mix(in srgb, var(--color-accent) 30%, transparent)",
                color: "var(--color-text)",
                fontFamily: "var(--font-dm-sans, system-ui)",
              }}
            >
              🎯 Ulule · octobre 2026
            </span>
          </div>

          <h3
            className="font-serif italic mb-2"
            style={{ color: "var(--color-text)", fontSize: "1.4rem" }}
          >
            L&apos;Académie Heredes
          </h3>
          <p
            className="text-sm mb-1"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            Tome 1
          </p>
          <p
            className="text-sm"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)", fontWeight: 500 }}
          >
            Sortie prévue · Août 2026
          </p>

          <div className="mt-6">
            <Link href="/salons" className="btn-outline text-xs">
              En savoir plus sur la campagne Ulule
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   NEWSLETTER CTA
═══════════════════════════════════════════ */
function NewsletterSection() {
  return (
    <section
      className="py-24 px-6"
      style={{
        background:
          "linear-gradient(180deg, var(--color-bg) 0%, color-mix(in srgb, var(--color-primary) 12%, var(--color-bg)) 100%)",
      }}
    >
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <span
            className="font-signature block"
            style={{ color: "var(--color-primary)", fontSize: "3rem" }}
          >
            cm
          </span>

          <h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "var(--color-text)" }}
          >
            Restez dans le murmure
          </h2>

          <p
            style={{
              color: "var(--color-muted)",
              fontFamily: "var(--font-dm-sans, system-ui)",
              fontSize: "0.95rem",
            }}
          >
            Actualités, avant-premières, salons à venir et offres exclusives.
            <br />
            Pas de spam. Juste des murmures.
          </p>

          <NewsletterSubscribeForm showArchiveLink />
        </motion.div>
      </div>
    </section>
  );
}
