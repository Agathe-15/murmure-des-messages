"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Campaign {
  id: number;
  subject: string;
  sentDate?: string;
  htmlContent: string;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NewsletterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/newsletter/campaigns/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((data: Campaign) => {
        setCampaign(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">

        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <Link
            href="/newsletter"
            className="text-sm inline-flex items-center gap-2 transition-opacity hover:opacity-70"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            ← Toutes les lettres
          </Link>
        </motion.div>

        {loading && (
          <p className="font-serif italic text-center py-20" style={{ color: "var(--color-muted)" }}>
            Chargement…
          </p>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="font-serif italic" style={{ color: "var(--color-muted)", fontSize: "1.1rem" }}>
              Cette lettre est introuvable.
            </p>
            <div className="mt-6">
              <Link href="/newsletter" className="btn-outline text-xs">
                ← Retour aux lettres
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && campaign && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Header */}
            <header className="mb-10 pb-8 border-b" style={{ borderColor: "var(--color-border)" }}>
              {campaign.sentDate && (
                <p
                  className="text-xs tracking-[0.3em] uppercase mb-3"
                  style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
                >
                  {formatDate(campaign.sentDate)}
                </p>
              )}
              <h1
                className="font-serif font-light"
                style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--color-text)", lineHeight: 1.2 }}
              >
                {campaign.subject}
              </h1>
            </header>

            {/* Email content — isolated container */}
            <div
              className="newsletter-content"
              dangerouslySetInnerHTML={{ __html: campaign.htmlContent }}
            />

            {/* Footer */}
            <footer className="mt-16 pt-8 border-t text-center" style={{ borderColor: "var(--color-border)" }}>
              <span
                className="font-signature block mb-4"
                style={{ color: "var(--color-primary)", fontSize: "3rem" }}
              >
                cm
              </span>
              <Link href="/newsletter" className="btn-outline text-xs">
                ← Toutes les lettres
              </Link>
            </footer>
          </motion.article>
        )}
      </div>
    </div>
  );
}
