import React from "react";
import { BarChart3, Medal, Shield, Trophy } from "lucide-react";

export function Dashboard({ metrics, scorers }) {
  if (!metrics) return null;

  return (
    <section className="dashboard-section">
      <h2 className="section-title">Dashboard Ejecutivo</h2>
      <div className="kpi-grid">
        <article className="kpi-card accent-gold">
          <Trophy size={28} />
          <strong>{metrics.champion}</strong>
          <span>Campeon</span>
        </article>
        <article className="kpi-card accent-blue">
          <Medal size={28} />
          <strong>{metrics.top_scorer.player_name}</strong>
          <span>
            {metrics.top_scorer.team_name} - {metrics.top_scorer.goals} goles
          </span>
        </article>
        <article className="kpi-card accent-green">
          <BarChart3 size={28} />
          <strong>{metrics.avg_goals_per_match}</strong>
          <span>Prom. goles/partido</span>
        </article>
        <article className="kpi-card accent-secondary">
          <Shield size={28} />
          <strong>{metrics.total_goals}</strong>
          <span>Goles en {metrics.total_matches} partidos</span>
        </article>
      </div>

      <section className="scorers-panel">
        <h3>Tabla de Goleadores por Equipo</h3>
        <div className="team-scorers-grid">
          {scorers.map((team) => (
            <article className="team-scorer-card" key={team.team_name}>
              <header>
                <strong title={team.team_name}>{team.team_name}</strong>
                <span>{team.total_goals} goles</span>
              </header>
              <ol>
                {team.players.slice(0, 5).map((player) => (
                  <li key={`${team.team_name}-${player.player_name}`}>
                    <span title={player.player_name}>{player.player_name}</span>
                    <strong>{player.goals}</strong>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
