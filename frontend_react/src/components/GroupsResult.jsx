import React from "react";

export function GroupsResult({ groups }) {
  if (!groups?.length) return null;

  return (
    <section>
      <h2 className="section-title">Fase de Grupos</h2>
      <div className="groups-grid">
        {groups.map((group) => (
          <article className="group-card" key={group.group}>
            <header>Grupo {group.group}</header>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Equipo</th>
                  <th>Pts</th>
                  <th>DG</th>
                </tr>
              </thead>
              <tbody>
                {group.standings.map((standing) => (
                  <tr
                    key={standing.team}
                    className={standing.position <= 2 ? "qualified" : "eliminated"}
                  >
                    <td>
                      <span className={`position-badge pos-${Math.min(standing.position, 4)}`}>
                        {standing.position}
                      </span>
                    </td>
                    <td className="team-name">{standing.team}</td>
                    <td>{standing.pts}</td>
                    <td>
                      {standing.gd >= 0 ? "+" : ""}
                      {standing.gd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        ))}
      </div>
    </section>
  );
}
