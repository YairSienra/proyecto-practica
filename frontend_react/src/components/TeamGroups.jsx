import React, { useMemo } from "react";
import { Shield } from "lucide-react";
import { groupBy } from "../utils/groups.js";

export function TeamGroups({ teams }) {
  const groups = useMemo(() => groupBy(teams, "group_name"), [teams]);
  const letters = Object.keys(groups).sort();

  if (!teams.length) {
    return (
      <section className="empty-state">
        <Shield size={32} />
        <p>No hay equipos cargados. Ejecuta la simulacion para generar las 48 selecciones.</p>
      </section>
    );
  }

  return (
    <section className="groups-grid">
      {letters.map((letter) => (
        <article className="group-card" key={letter}>
          <header>Grupo {letter}</header>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Equipo</th>
                <th>Cod.</th>
              </tr>
            </thead>
            <tbody>
              {groups[letter].map((team, index) => (
                <tr key={team.id} className={index < 2 ? "qualified" : "eliminated"}>
                  <td>
                    <span className={`position-badge pos-${Math.min(index + 1, 4)}`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="team-name">{team.name}</td>
                  <td>{team.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      ))}
    </section>
  );
}
