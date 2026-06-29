"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNewsletterStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setNewsletterStatus(res.ok ? "success" : "error");
    } catch {
      setNewsletterStatus("error");
    }
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center mb-20">
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
            Restons en contact
          </p>
          <h1 className="font-serif font-light" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--color-text)" }}>
            Contact
          </h1>
          <div className="section-divider mt-6">✦ ✦ ✦</div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Newsletter */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="flex flex-col gap-5">
            <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.5rem" }}>
              Newsletter
            </h2>
            <p style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", fontSize: "0.9rem", lineHeight: 1.7 }}>
              Rejoignez le murmure : actualités, avant-premières des nouveaux livres,
              annonces de salons et offres exclusives pour les abonnés.
              <br /><br />
              Pas de spam. Un envoi par mois, au maximum.
            </p>

            {newsletterStatus === "success" ? (
              <div
                className="p-4 rounded-sm text-center"
                style={{ background: "color-mix(in srgb, var(--color-primary) 10%, var(--color-card))", border: "1px solid var(--color-border)" }}
              >
                <p className="font-serif italic" style={{ color: "var(--color-primary)", fontSize: "1.1rem" }}>
                  Merci ! Vous êtes dans le murmure ✦
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="votre@email.com"
                  className="input-season"
                />
                <button type="submit" className="btn-primary justify-center" disabled={newsletterStatus === "loading"}>
                  {newsletterStatus === "loading" ? "Inscription…" : "S'abonner à la newsletter"}
                </button>
                {newsletterStatus === "error" && (
                  <p className="text-xs" style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                    Une erreur est survenue. Réessayez.
                  </p>
                )}
              </form>
            )}
          </motion.div>

          {/* Direct contact */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="flex flex-col gap-5">
            <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.5rem" }}>
              Contact direct
            </h2>
            <p style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", fontSize: "0.9rem", lineHeight: 1.7 }}>
              Pour toute demande — commande, partenariat, invitation en salon,
              interview, ou simplement pour partager vos impressions de lecture —
              n&apos;hésitez pas à me contacter directement.
            </p>

            <div className="flex flex-col gap-4">
              {[
                {
                  icon: "✉",
                  label: "Email",
                  value: "contact@murmuredesmessages.com",
                  href: "mailto:contact@murmuredesmessages.com",
                },
                {
                  icon: "📷",
                  label: "Instagram",
                  value: "@murmuredesmessages",
                  href: "#",
                },
                {
                  icon: "📖",
                  label: "Commande directe",
                  value: "Formulaire de commande",
                  href: "/commander",
                },
              ].map(({ icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 card-season rounded-sm p-4 transition-opacity hover:opacity-80"
                >
                  <span className="text-xl w-8 text-center" style={{ color: "var(--color-primary)" }}>
                    {icon}
                  </span>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                      {label}
                    </p>
                    <p className="text-sm" style={{ color: "var(--color-text)", fontFamily: "var(--font-dm-sans, system-ui)", fontWeight: 500 }}>
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
          className="mt-20 text-center"
        >
          <span className="font-signature block" style={{ color: "var(--color-primary)", fontSize: "3.5rem" }}>
            cm
          </span>
          <p className="font-serif italic mt-2" style={{ color: "var(--color-muted)", fontSize: "1rem" }}>
            Murmure des Messages · murmuredesmessages.com
          </p>
        </motion.div>
      </div>
    </div>
  );
}
