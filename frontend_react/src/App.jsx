import React, { useEffect, useState } from "react";
import { Play, Trophy } from "lucide-react";
import {
  getDashboardMetrics,
  getTeamScorers,
  getTeams,
  runSimulation,
} from "./api/worldCupApi.js";
import { AppFooter } from "./components/AppFooter.jsx";
import { AppHeader } from "./components/AppHeader.jsx";
import { Dashboard } from "./components/Dashboard.jsx";
import { GroupsResult } from "./components/GroupsResult.jsx";
import { Hero } from "./components/Hero.jsx";
import { Knockout } from "./components/Knockout.jsx";
import { LoadingOverlay } from "./components/LoadingOverlay.jsx";
import { SummaryBar } from "./components/SummaryBar.jsx";
import { TeamGroups } from "./components/TeamGroups.jsx";

export function App() {
  const [teams, setTeams] = useState([]);
  const [result, setResult] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [scorers, setScorers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadTeams() {
    const data = await getTeams();
    setTeams(data);
  }

  async function loadDashboard() {
    const [metricsData, scorerData] = await Promise.all([
      getDashboardMetrics(),
      getTeamScorers(),
    ]);
    setMetrics(metricsData);
    setScorers(scorerData);
  }

  async function simulateWorldCup() {
    setLoading(true);
    setError("");

    try {
      const simulation = await runSimulation();
      setResult(simulation);
      await loadTeams();
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTeams().catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <LoadingOverlay show={loading} />
      <AppHeader />
      <Hero />

      <main className="container main-content">
        <div className="actions">
          <button className="btn-cda" disabled={loading} onClick={simulateWorldCup}>
            <Play size={18} />
            Simular Mundial
          </button>
        </div>

        {error ? <div className="alert-error">{error}</div> : null}

        <section>
          <h2 className="section-title">Equipos</h2>
          <TeamGroups teams={teams} />
        </section>

        {result ? (
          <>
            <hr className="divider" />
            <h2 className="section-title">Resultados del Torneo</h2>
            <SummaryBar result={result} metrics={metrics} />
            <GroupsResult groups={result.groups} />
            <hr className="divider" />
            <Knockout result={result} />
            <section className="champion-banner">
              <Trophy size={48} />
              <strong>{result.champion}</strong>
              <span>Campeon del Mundo 2026</span>
            </section>
            <hr className="divider" />
            <Dashboard metrics={metrics} scorers={scorers} />
          </>
        ) : null}
      </main>

      <AppFooter />
    </>
  );
}
