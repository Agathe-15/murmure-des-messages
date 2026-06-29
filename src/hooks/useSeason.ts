"use client";

import { useState, useEffect, useCallback } from "react";

export type Season = "printemps" | "ete" | "automne" | "hiver";

export const SEASON_LABELS: Record<Season, string> = {
  printemps: "Printemps",
  ete: "Été",
  automne: "Automne",
  hiver: "Hiver",
};

export const SEASON_ICONS: Record<Season, string> = {
  printemps: "🌸",
  ete: "☀️",
  automne: "🍂",
  hiver: "❄️",
};

function detectSeason(): Season {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return "printemps";
  if (month >= 6 && month <= 8) return "ete";
  if (month >= 9 && month <= 11) return "automne";
  return "hiver";
}

export function useSeason() {
  const [season, setSeason] = useState<Season>("printemps");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("mdm_season") as Season | null;
    const seasons: Season[] = ["printemps", "ete", "automne", "hiver"];
    const initial = stored && seasons.includes(stored) ? stored : detectSeason();
    setSeason(initial);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-season", season);
  }, [season, mounted]);

  const changeSeason = useCallback((newSeason: Season) => {
    setSeason(newSeason);
    localStorage.setItem("mdm_season", newSeason);
  }, []);

  return { season, changeSeason, mounted };
}
