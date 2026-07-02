const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

export async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Error HTTP ${response.status}`);
  }

  return response.json();
}

export function getTeams() {
  return api("/teams/");
}

export function runSimulation() {
  return api("/simulator/run", { method: "POST" });
}

export function getDashboardMetrics() {
  return api("/metrics/dashboard");
}

export function getTeamScorers() {
  return api("/metrics/team-scorers");
}
