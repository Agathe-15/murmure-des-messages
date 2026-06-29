"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSeasonContext } from "./SeasonProvider";
import { Season, SEASON_LABELS, SEASON_ICONS } from "@/hooks/useSeason";

const SEASONS: Season[] = ["printemps", "ete", "automne", "hiver"];

export default function SeasonToggle() {
  const { season, changeSeason, mounted } = useSeasonContext();
  const [open, setOpen] = useState(false);

  if (!mounted) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        title="Changer la saison"
        style={{ color: "var(--color-text)", fontSize: "1.3rem" }}
        className="w-11 h-11 flex items-center justify-center rounded-full hover:opacity-70 transition-opacity"
        aria-label="Changer la saison"
      >
        {SEASON_ICONS[season]}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-11 z-50 rounded-sm shadow-xl overflow-hidden"
              style={{
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
                minWidth: "140px",
              }}
            >
              {SEASONS.map((s) => (
                <button
                  key={s}
                  onClick={() => { changeSeason(s); setOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm transition-colors text-left"
                  style={{
                    color: s === season ? "var(--color-primary)" : "var(--color-text)",
                    background: s === season
                      ? "color-mix(in srgb, var(--color-primary) 12%, transparent)"
                      : "transparent",
                    fontFamily: "var(--font-dm-sans, system-ui)",
                    fontWeight: s === season ? "500" : "400",
                  }}
                >
                  <span>{SEASON_ICONS[s]}</span>
                  <span>{SEASON_LABELS[s]}</span>
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
