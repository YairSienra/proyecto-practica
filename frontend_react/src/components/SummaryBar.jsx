import React from "react";
import { countTournamentMatches } from "../utils/tournament.js";

export function SummaryBar({ result, metrics }) {
  if (!result) return null;

  return (
    <section className="stats-bar">
      <div>
        <strong>{result.groups.length * 4}</strong>
        <span>Equipos</span>
      </div>
      <div>
        <strong>{countTournamentMatches(result)}</strong>
        <span>Partidos</span>
      </div>
      <div>
        <strong>{metrics?.total_goals ?? "-"}</strong>
        <span>Goles</span>
      </div>
      <div>
        <strong>{result.champion}</strong>
        <span>Campeon</span>
      </div>
    </section>
  );
}
