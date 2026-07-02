import React from "react";
import { MatchCard } from "./MatchCard.jsx";

export function Knockout({ result }) {
  if (!result) return null;

  const rounds = [
    ["round-32", "Ronda de 32", result.round_of_32 ?? []],
    ["round-16", "Octavos de Final", result.round_of_16],
    ["quarterfinals", "Cuartos de Final", result.quarterfinals],
    ["semifinals", "Semifinales", result.semifinals],
  ];

  return (
    <section>
      <h2 className="section-title">Fase Eliminatoria</h2>
      <div className="knockout-stack">
        {rounds.map(([className, title, matches]) => (
          <section className={`round-section ${className}`} key={title}>
            <h3>
              {title} <span>{matches.length} partidos</span>
            </h3>
            <div className="matches-grid">
              {matches.map((match, index) => (
                <MatchCard match={match} key={`${title}-${index}`} />
              ))}
            </div>
          </section>
        ))}

        {result.third_place ? (
          <section className="round-section third-place">
            <h3>Tercer Puesto</h3>
            <div className="matches-grid single">
              <MatchCard match={result.third_place} />
            </div>
          </section>
        ) : null}

        <section className="round-section final-round">
          <h3>Final</h3>
          <div className="matches-grid single">
            <MatchCard match={result.final} />
          </div>
        </section>
      </div>
    </section>
  );
}
