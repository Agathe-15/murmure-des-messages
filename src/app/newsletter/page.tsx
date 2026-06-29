"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import NewsletterSubscribeForm from "@/components/NewsletterSubscribeForm";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

interface Campaign {
  id: number;
  subject: string;
  sentDate: string;
  previewText: string;
}

interface UpcomingCampaign {
  id: number;
  subject: string;
  scheduledAt: string;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export default function NewsletterPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [upcoming, setUpcoming] = useState<UpcomingCampaign | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/newsletter/campaigns").then((r) => r.json()),
      fetch("/api/newsletter/upcoming").then((r) => r.json()),
    ])
      .then(([c, u]: [Campaign[], UpcomingCampaign | null]) => {
        setCampaigns(c ?? []);
        setUpcoming(u);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">

        {/* ── Header ── */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center mb-20">
          <span className="font-signature block mb-3" style={{ color: "var(--color-primary)", fontSize: "3.5rem" }}>
            cm
          </span>
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            Le murmure
          </p>
          <h1
            className="font-serif font-light"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--color-text)" }}
          >
            Newsletter
          </h1>
          <p
            className="font-serif italic mt-4 max-w-md mx-auto"
            style={{ color: "var(--color-muted)", fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            Des mots choisis, envoyés avec intention. Actualités, avant-premières,
            coulisses de l&apos;écriture et offres exclusives.
          </p>
          <div className="section-divider mt-6">✦ ✦ ✦</div>
        </motion.div>

        {/* ── Section 1 : Formulaire ── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="mb-20"
        >
          <div
            className="rounded-sm p-10"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 8%, var(--color-card)), var(--color-card))",
              border: "1px solid var(--color-border)",
            }}
          >
            <h2
              className="font-serif italic mb-2 text-center"
              style={{ color: "var(--color-text)", fontSize: "1.5rem" }}
            >
              Rejoindre le murmure
            </h2>
            <p
              className="text-sm mb-8 text-center"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", lineHeight: 1.7 }}
            >
              Pas de spam. Un envoi par mois, au maximum.
            </p>
            <NewsletterSubscribeForm />
          </div>
        </motion.section>

        {/* ── Section 2 : Archives ── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2
            className="font-serif italic mb-8"
            style={{ color: "var(--color-text)", fontSize: "1.4rem" }}
          >
            Mes dernières lettres
          </h2>

          {loading ? (
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Chargement…
            </p>
          ) : campaigns.length === 0 ? (
            <div className="card-season rounded-sm p-8 text-center">
              <p className="font-serif italic" style={{ color: "var(--color-muted)", fontSize: "1.05rem" }}>
                Les premières lettres arrivent bientôt ✦
              </p>
              <p
                className="text-sm mt-2"
                style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
              >
                Inscrivez-vous pour ne rien manquer.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {campaigns.map((campaign, i) => (
                <motion.div
                  key={campaign.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  className="card-season rounded-sm p-6 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1">
                      <p
                        className="text-xs mb-1"
                        style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)", letterSpacing: "0.05em" }}
                      >
                        {formatDate(campaign.sentDate)}
                      </p>
                      <h3
                        className="font-serif italic"
                        style={{ color: "var(--color-text)", fontSize: "1.15rem" }}
                      >
                        {campaign.subject}
                      </h3>
                    </div>
                  </div>
                  {campaign.previewText && (
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
                    >
                      {campaign.previewText.slice(0, 150)}
                      {campaign.previewText.length > 150 ? "…" : ""}
                    </p>
                  )}
                  <div>
                    <Link
                      href={`/newsletter/${campaign.id}`}
                      className="btn-outline text-xs"
                    >
                      Lire la lettre complète →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.section>

        {/* ── Section 3 : Prochainement ── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <div
            className="rounded-sm p-8"
            style={{
              background: "color-mix(in srgb, var(--color-secondary) 15%, var(--color-card))",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
            >
              Prochainement
            </p>
            {!loading && upcoming ? (
              <>
                <p className="font-serif italic mb-1" style={{ color: "var(--color-text)", fontSize: "1.15rem" }}>
                  {upcoming.subject}
                </p>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)", fontWeight: 500 }}
                >
                  Prévue le {formatDate(upcoming.scheduledAt)}
                </p>
              </>
            ) : (
              <p className="font-serif italic" style={{ color: "var(--color-muted)", fontSize: "1.05rem" }}>
                Une nouvelle lettre arrive bientôt…
              </p>
            )}
          </div>
        </motion.section>

      </div>
    </div>
  );
}
