"use client";

import { createContext, useContext } from "react";
import { useSeason, Season } from "@/hooks/useSeason";

interface SeasonContextValue {
  season: Season;
  changeSeason: (s: Season) => void;
  mounted: boolean;
}

const SeasonContext = createContext<SeasonContextValue>({
  season: "printemps",
  changeSeason: () => {},
  mounted: false,
});

export function SeasonProvider({ children }: { children: React.ReactNode }) {
  const { season, changeSeason, mounted } = useSeason();

  return (
    <SeasonContext.Provider value={{ season, changeSeason, mounted }}>
      {children}
    </SeasonContext.Provider>
  );
}

export function useSeasonContext() {
  return useContext(SeasonContext);
}
