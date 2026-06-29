"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { Event } from "@/lib/events";

const LIMIT = 3;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

function formatDateRange(start: string, end?: string | null): string {
  const [y, m, d] = start.split("-").map(Number);
  const startDate = new Date(y, m - 1, d);
  const startStr = startDate.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  if (!end) return startStr;
  const [y2, m2, d2] = end.split("-").map(Number);
  const endDate = new Date(y2, m2 - 1, d2);
  if (m === m2 && y === y2) {
    return `${d}–${d2} ${startDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}`;
  }
  return `${startStr} – ${endDate.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}`;
}

function TypeBadge({ type, past }: { type: Event["type"]; past: boolean }) {
  if (past) {
    return (
      <span
        className="inline-block text-xs px-2 py-0.5 rounded-full"
        style={{
          background: "color-mix(in srgb, var(--color-muted) 15%, transparent)",
          color: "var(--color-muted)",
          fontFamily: "var(--font-dm-sans, system-ui)",
        }}
      >
        Passé
      </span>
    );
  }
  if (type === "ulule") {
    return (
      <span
        className="inline-block text-xs px-2 py-0.5 rounded-full font-medium"
        style={{
          background: "color-mix(in srgb, var(--color-accent) 30%, transparent)",
          color: "var(--color-text)",
          fontFamily: "var(--font-dm-sans, system-ui)",
        }}
      >
        🎯 Ulule
      </span>
    );
  }
  if (type === "dedicace") {
    return (
      <span
        className="inline-block text-xs px-2 py-0.5 rounded-full"
        style={{
          background: "color-mix(in srgb, var(--color-secondary) 25%, transparent)",
          color: "var(--color-text)",
          fontFamily: "var(--font-dm-sans, system-ui)",
        }}
      >
        ✍ Dédicace
      </span>
    );
  }
  return (
    <span
      className="inline-block text-xs px-2 py-0.5 rounded-full"
      style={{
        background: "color-mix(in srgb, var(--color-primary) 15%, transparent)",
        color: "var(--color-primary)",
        fontFamily: "var(--font-dm-sans, system-ui)",
      }}
    >
      À venir
    </span>
  );
}

function UpcomingCardInner({ event }: { event: Event }) {
  return (
    <div
      className="card-season rounded-sm p-6 flex flex-col md:flex-row md:items-start gap-4"
      style={
        event.type === "ulule"
          ? {
              borderColor: "var(--color-accent)",
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 8%, var(--color-card)), var(--color-card))",
            }
          : undefined
      }
    >
      <div className="shrink-0">
        <p
          className="font-serif italic"
          style={{ color: "var(--color-primary)", fontSize: "1rem", minWidth: "150px" }}
        >
          {formatDateRange(event.date_start, event.date_end)}
        </p>
        <div className="mt-1.5">
          <TypeBadge type={event.type} past={false} />
        </div>
      </div>
      <div className="flex-1">
        <h3 className="font-serif italic mb-1" style={{ color: "var(--color-text)", fontSize: "1.2rem" }}>
          {event.title}
        </h3>
        {(event.location || event.city) && (
          <p
            className="text-xs mb-2"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            📍 {[event.location, event.city, event.country].filter(Boolean).join(", ")}
          </p>
        )}
        {event.description && (
          <p
            className="text-sm"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", lineHeight: 1.6 }}
          >
            {event.description}
          </p>
        )}
        {event.url && (
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-xs btn-outline"
          >
            En savoir plus →
          </a>
        )}
      </div>
    </div>
  );
}

function PastItemInner({ event }: { event: Event }) {
  return (
    <div className="flex gap-6" style={{ opacity: 0.6 }}>
      <div className="w-20 shrink-0 text-right">
        <p className="font-serif italic text-sm leading-tight" style={{ color: "var(--color-muted)" }}>
          {(() => {
            const [y, m, d] = event.date_start.split("-").map(Number);
            return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
              month: "short",
              year: "numeric",
            });
          })()}
        </p>
      </div>
      <div className="relative shrink-0 flex items-start pt-1">
        <div
          className="w-3 h-3 rounded-full border-2"
          style={{ borderColor: "var(--color-muted)", background: "var(--color-bg)" }}
        />
      </div>
      <div className="flex-1 pb-2">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <h3 className="font-serif italic" style={{ color: "var(--color-muted)", fontSize: "1rem" }}>
            {event.title}
          </h3>
          <TypeBadge type={event.type} past={true} />
        </div>
        {(event.location || event.city) && (
          <p className="text-xs" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
            📍 {[event.location, event.city, event.country].filter(Boolean).join(", ")}
          </p>
        )}
        {event.description && (
          <p
            className="text-xs mt-1"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)", lineHeight: 1.5 }}
          >
            {event.description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function SalonsPage() {
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [past, setPast] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showAllPast, setShowAllPast] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/events/upcoming").then((r) => r.json()),
      fetch("/api/events/past").then((r) => r.json()),
    ])
      .then(([up, pt]: [Event[], Event[]]) => {
        setUpcoming(up);
        setPast(pt);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const ululeUpcoming = upcoming.find((e) => e.type === "ulule");
  const hasMoreUpcoming = upcoming.length > LIMIT;
  const hasMorePast = past.length > LIMIT;

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center mb-20">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
          >
            Événements & financement
          </p>
          <h1
            className="font-serif font-light"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--color-text)" }}
          >
            Salons & Ulule
          </h1>
          <div className="section-divider mt-6">✦ ✦ ✦</div>
        </motion.div>

        {/* ── Upcoming events ─────────────────────────────── */}
        <motion.section variants={fadeUp} initial="hidden" animate="visible" custom={1} className="mb-20">
          <h2 className="font-serif italic mb-8" style={{ color: "var(--color-text)", fontSize: "1.4rem" }}>
            Prochains rendez-vous
          </h2>

          {loading ? (
            <p className="font-serif italic" style={{ color: "var(--color-muted)" }}>
              Chargement…
            </p>
          ) : upcoming.length === 0 ? (
            <div className="card-season rounded-sm p-10 text-center">
              <p className="font-serif italic" style={{ color: "var(--color-muted)", fontSize: "1.15rem" }}>
                Prochain rendez-vous à annoncer bientôt — restez connectés !
              </p>
              <p
                className="text-sm mt-3"
                style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
              >
                Abonnez-vous à la newsletter pour ne rien manquer.
              </p>
              <div className="mt-5">
                <Link href="/contact" className="btn-primary text-xs">
                  S&apos;abonner
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* First LIMIT items — always visible */}
              {upcoming.slice(0, LIMIT).map((event, i) => (
                <motion.div key={event.id} variants={fadeUp} initial="hidden" animate="visible" custom={i + 2}>
                  <UpcomingCardInner event={event} />
                </motion.div>
              ))}

              {/* Extra items — animated in on demand */}
              <AnimatePresence>
                {showAllUpcoming &&
                  upcoming.slice(LIMIT).map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                    >
                      <UpcomingCardInner event={event} />
                    </motion.div>
                  ))}
              </AnimatePresence>

              {/* "Voir tous" button */}
              {hasMoreUpcoming && !showAllUpcoming && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center pt-2"
                >
                  <button
                    onClick={() => setShowAllUpcoming(true)}
                    className="btn-outline text-xs"
                  >
                    Voir tous les événements ({upcoming.length}) →
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </motion.section>

        {/* ── Ulule highlight ──────────────────────────────── */}
        {!loading && ululeUpcoming && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-sm p-10 text-center mb-20"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 10%, var(--color-bg)), color-mix(in srgb, var(--color-accent) 15%, var(--color-bg)))",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="text-xs tracking-[0.4em] uppercase mb-4"
              style={{ color: "var(--color-primary)", fontFamily: "var(--font-dm-sans, system-ui)" }}
            >
              Financement participatif
            </p>
            <h2
              className="font-serif font-light mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "var(--color-text)" }}
            >
              {ululeUpcoming.title}
            </h2>
            {ululeUpcoming.description && (
              <p
                style={{
                  color: "var(--color-muted)",
                  fontFamily: "var(--font-dm-sans, system-ui)",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                  maxWidth: "480px",
                  margin: "0 auto 1.5rem",
                }}
              >
                {ululeUpcoming.description}
              </p>
            )}
            <div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-sm"
              style={{
                background: "color-mix(in srgb, var(--color-primary) 12%, var(--color-card))",
                border: "1px solid var(--color-primary)",
              }}
            >
              <span className="text-2xl">🎯</span>
              <div className="text-left">
                <p className="text-xs" style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}>
                  Lancement prévu
                </p>
                <p className="font-serif italic" style={{ color: "var(--color-text)", fontSize: "1.1rem" }}>
                  {formatDateRange(ululeUpcoming.date_start, ululeUpcoming.date_end)}
                </p>
              </div>
            </div>
            {ululeUpcoming.url ? (
              <div className="mt-6">
                <a href={ululeUpcoming.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Voir la campagne →
                </a>
              </div>
            ) : (
              <>
                <p
                  className="mt-6 text-sm"
                  style={{ color: "var(--color-muted)", fontFamily: "var(--font-dm-sans, system-ui)" }}
                >
                  Abonnez-vous à la newsletter pour être notifié du lancement.
                </p>
                <div className="mt-4">
                  <Link href="/contact" className="btn-primary">
                    Rester informé
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        )}

        {/* ── Past events ──────────────────────────────────── */}
        {!loading && past.length > 0 && (
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-serif italic mb-8" style={{ color: "var(--color-text)", fontSize: "1.4rem" }}>
              Événements passés
            </h2>

            <div className="relative">
              {/* Timeline line — spans the full height of visible items */}
              <div
                className="absolute left-[5.5rem] top-0 bottom-0 w-px"
                style={{ background: "var(--color-border)" }}
              />

              <div className="flex flex-col gap-6">
                {/* First LIMIT items */}
                {past.slice(0, LIMIT).map((event, i) => (
                  <motion.div
                    key={event.id}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                  >
                    <PastItemInner event={event} />
                  </motion.div>
                ))}

                {/* Extra past items — animated in */}
                <AnimatePresence>
                  {showAllPast &&
                    past.slice(LIMIT).map((event, i) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                      >
                        <PastItemInner event={event} />
                      </motion.div>
                    ))}
                </AnimatePresence>
              </div>

              {/* "Voir tous" button for past */}
              {hasMorePast && !showAllPast && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center mt-8"
                >
                  <button
                    onClick={() => setShowAllPast(true)}
                    className="btn-outline text-xs"
                  >
                    Voir tous les événements passés ({past.length}) →
                  </button>
                </motion.div>
              )}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}
