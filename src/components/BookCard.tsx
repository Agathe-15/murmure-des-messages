"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface BookCardProps {
  id: number;
  title: string;
  series?: string | null;
  tome?: number | null;
  price?: number;
  cover_image?: string | null;
  amazon_url?: string | null;
  available?: number;
  index?: number;
}

export default function BookCard({
  id,
  title,
  series,
  tome,
  price = 15,
  cover_image,
  amazon_url,
  available = 1,
  index = 0,
}: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-season rounded-sm overflow-hidden flex flex-col"
    >
      {/* Cover */}
      <div
        className="relative aspect-[2/3] overflow-hidden"
        style={{ background: "var(--color-secondary)" }}
      >
        {cover_image ? (
          <Image
            src={cover_image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <PlaceholderCover title={title} series={series} tome={tome} />
        )}
        {!available && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "color-mix(in srgb, var(--color-text) 60%, transparent)" }}
          >
            <span
              className="font-serif italic text-sm px-3 py-1"
              style={{
                color: "var(--color-bg)",
                border: "1px solid var(--color-bg)",
              }}
            >
              Bientôt disponible
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {series && (
          <p
            className="text-xs tracking-widest uppercase"
            style={{
              color: "var(--color-primary)",
              fontFamily: "var(--font-dm-sans, system-ui)",
            }}
          >
            {series}{tome ? ` — Tome ${tome}` : ""}
          </p>
        )}
        <h3
          className="font-serif italic leading-snug"
          style={{ color: "var(--color-text)", fontSize: "1.1rem" }}
        >
          {title}
        </h3>
        <p
          className="text-sm mt-auto pt-2"
          style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
        >
          {price.toFixed(2)} €
        </p>

        {/* Actions */}
        {available ? (
          <div className="flex gap-2 mt-2 flex-wrap">
            <Link href="/commander" className="btn-primary text-xs flex-1 justify-center">
              Commander
            </Link>
            {amazon_url && (
              <a
                href={amazon_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs flex-1 justify-center"
              >
                Amazon
              </a>
            )}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

function PlaceholderCover({
  title,
  series,
  tome,
}: {
  title: string;
  series?: string | null;
  tome?: number | null;
}) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
      style={{
        background:
          "linear-gradient(160deg, var(--color-secondary) 0%, var(--color-primary) 100%)",
      }}
    >
      <div
        className="w-px self-stretch mb-4"
        style={{ background: "color-mix(in srgb, var(--color-bg) 40%, transparent)" }}
      />
      {series && (
        <p
          className="text-xs tracking-widest uppercase mb-2"
          style={{
            color: "color-mix(in srgb, var(--color-bg) 80%, transparent)",
            fontFamily: "var(--font-dm-sans, system-ui)",
          }}
        >
          {series}
          {tome ? ` · ${tome}` : ""}
        </p>
      )}
      <p
        className="font-serif italic"
        style={{
          color: "var(--color-bg)",
          fontSize: "1.15rem",
          lineHeight: 1.3,
        }}
      >
        {title}
      </p>
      <div
        className="w-px self-stretch mt-4"
        style={{ background: "color-mix(in srgb, var(--color-bg) 40%, transparent)" }}
      />
    </div>
  );
}
