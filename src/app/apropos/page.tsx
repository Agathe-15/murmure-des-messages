"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12 },
  }),
};

export default function AProposPage() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
            L&apos;auteure
          </p>
          <h1 className="font-serif font-light" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--color-text)" }}>
            À propos
          </h1>
          <div className="section-divider mt-6">✦ ✦ ✦</div>
        </motion.div>

        {/* Portrait placeholder + name */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="flex flex-col items-center mb-14"
        >
          <div
            className="w-40 h-40 rounded-full mb-6 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, var(--color-secondary), color-mix(in srgb, var(--color-primary) 50%, var(--color-secondary)))",
              boxShadow: "0 8px 40px color-mix(in srgb, var(--color-primary) 20%, transparent)",
            }}
          >
            <span className="font-signature" style={{ color: "var(--color-bg)", fontSize: "3.5rem" }}>
              cm
            </span>
          </div>
          <h2 className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.8rem" }}>
            Murmure des Messages
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
            Auteure indépendante · Dark romance & Romantasy
          </p>
        </motion.div>

        {/* Bio */}
        <div className="flex flex-col gap-6">
          {[
            {
              i: 2,
              text: `Bienvenue dans l'univers de Murmure des Messages. Je suis une auteure passionnée par les histoires qui brisent les cœurs avant de les réparer — des romances intenses, des personnages complexes, des univers qui vous happent dès la première page.`,
            },
            {
              i: 3,
              text: `Ma plume oscille entre la dark romance et la romantasy : des relations qui brûlent, des secrets enfouis, des mondes où la magie s'entremêle au désir. Avec la série L'Ascension de l'Héritière, j'explore les zones d'ombre du pouvoir et de l'amour interdit.`,
            },
            {
              i: 4,
              text: `Prochainement, L'Académie Heredes vous plongera dans un monde de romantasy où l'héritage, la trahison et la magie se disputent les âmes de mes personnages. Une nouvelle série, une nouvelle obsession.`,
            },
            {
              i: 5,
              text: `Je crois profondément à la connexion directe entre l'auteure et ses lecteurs. C'est pourquoi je propose mes livres en commande directe, avec dédicace sur demande, envoi en France comme au Canada.`,
            },
          ].map(({ i, text }) => (
            <motion.p
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="leading-relaxed"
              style={{
                color: "var(--color-text)",
                fontFamily: "var(--font-dm-sans, system-ui)",
                fontSize: "1rem",
                lineHeight: 1.8,
              }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={6}
          className="my-12 py-8 px-8 text-center"
          style={{
            borderLeft: "none",
            background: "color-mix(in srgb, var(--color-primary) 8%, var(--color-bg))",
            borderTop: "1px solid var(--color-border)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <p
            className="font-serif italic leading-relaxed"
            style={{ color: "var(--color-text)", fontSize: "clamp(1.2rem, 3vw, 1.6rem)" }}
          >
            &ldquo;Les histoires les plus belles sont celles qui murmurent longtemps après qu&apos;on a tourné la dernière page.&rdquo;
          </p>
          <span className="font-signature block mt-4" style={{ color: "var(--color-primary)", fontSize: "2.5rem" }}>
            cm
          </span>
        </motion.blockquote>

        {/* Links */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={7}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link href="/livres" className="btn-primary">
            Découvrir les livres
          </Link>
          <Link href="/contact" className="btn-outline">
            Me contacter
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
