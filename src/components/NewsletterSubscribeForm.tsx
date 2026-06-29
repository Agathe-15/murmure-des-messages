"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Props {
  showArchiveLink?: boolean;
}

export default function NewsletterSubscribeForm({ showArchiveLink = false }: Props) {
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prenom: prenom.trim(), email: email.trim() }),
        cache: "no-store",
      });
      const data = await res.json() as { success?: boolean; error?: string };
      if (res.ok && data.success) {
        setStatus("success");
      } else {
        setErrorMsg(data.error ?? "Une erreur est survenue.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Erreur réseau. Réessayez.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <p className="font-serif italic" style={{ color: "var(--color-primary)", fontSize: "1.15rem" }}>
          Merci {prenom ? `${prenom},` : ","} vous êtes dans le murmure ✦
        </p>
        <p
          className="text-sm mt-2"
          style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
        >
          Vous recevrez la prochaine lettre dès qu&apos;elle sera envoyée.
        </p>
        {showArchiveLink && (
          <div className="mt-5">
            <Link href="/newsletter" className="btn-outline text-xs">
              Voir les dernières lettres →
            </Link>
          </div>
        )}
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          placeholder="Votre prénom"
          className="input-season"
          style={{ maxWidth: "180px" }}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="votre@email.com"
          className="input-season flex-1"
        />
        <button
          type="submit"
          className="btn-primary whitespace-nowrap"
          disabled={status === "loading"}
        >
          {status === "loading" ? "…" : "S'abonner"}
        </button>
      </div>
      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs"
            style={{ color: "#C44", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            {errorMsg}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
