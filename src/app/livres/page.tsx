"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BookCard from "@/components/BookCard";
import type { Product } from "@/lib/products";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function LivresPage() {
  const [books, setBooks] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setBooks(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const series = [...new Set(books.map((b) => b.series).filter(Boolean))] as string[];
  const comingSoon = books.filter((b) => !b.available);
  const available = books.filter((b) => b.available);

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-center mb-20"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            Catalogue complet
          </p>
          <h1
            className="font-serif font-light"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--color-text)" }}
          >
            Les livres
          </h1>
          <p
            className="font-serif italic mt-4"
            style={{ color: "var(--color-muted)", fontSize: "1.1rem" }}
          >
            Dark romance · Romantasy
          </p>
          <div className="section-divider mt-6">✦ ✦ ✦</div>
        </motion.div>

        {loading && (
          <div className="text-center py-20">
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Chargement…
            </p>
          </div>
        )}

        {/* Available books by series */}
        {!loading && series.map((s, si) => {
          const seriesBooks = available.filter((b) => b.series === s);
          if (!seriesBooks.length) return null;
          return (
            <div key={s} className="mb-16">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={si}
                className="font-serif font-light mb-10 text-center"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "var(--color-text)" }}
              >
                {s}
              </motion.h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {seriesBooks.map((book, i) => (
                  <BookCard key={book.id} {...book} index={i} />
                ))}
              </div>
            </div>
          );
        })}

        {/* Books without series */}
        {!loading && (() => {
          const standalone = available.filter((b) => !b.series);
          if (!standalone.length) return null;
          return (
            <div className="mb-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {standalone.map((book, i) => (
                  <BookCard key={book.id} {...book} index={i} />
                ))}
              </div>
            </div>
          );
        })()}

        {/* Coming soon */}
        {!loading && comingSoon.length > 0 && (
          <div className="mt-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3"
                style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
              >
                Prochainement
              </p>
              <div className="section-divider">✦ ✦ ✦</div>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {comingSoon.map((book, i) => (
                <BookCard key={book.id} {...book} index={i} />
              ))}
            </div>
          </div>
        )}

        {!loading && books.length === 0 && (
          <div className="text-center py-20">
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Le catalogue arrive bientôt…
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
