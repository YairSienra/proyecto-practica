import React from "react";

export function MatchCard({ match }) {
  return (
    <article className="match-card">
      <div className={`match-line ${match.winner === match.home_team ? "winner" : ""}`}>
        <span>{match.home_team}</span>
        <strong>{match.home_goals}</strong>
      </div>
      <div className={`match-line ${match.winner === match.away_team ? "winner" : ""}`}>
        <span>{match.away_team}</span>
        <strong>{match.away_goals}</strong>
      </div>
    </article>
  );
}
