export const teams = [
  { id: 1, name: "Mexico", code: "MEX", group_name: "A" },
  { id: 2, name: "Marruecos", code: "MAR", group_name: "A" },
  { id: 3, name: "Corea del Sur", code: "KOR", group_name: "A" },
  { id: 4, name: "Escocia", code: "SCO", group_name: "A" },
];

export const match = {
  home_team: "Mexico",
  away_team: "Marruecos",
  home_goals: 2,
  away_goals: 1,
  winner: "Mexico",
};

export const group = {
  group: "A",
  standings: [
    { team: "Mexico", pts: 7, gf: 5, ga: 2, gd: 3, position: 1 },
    { team: "Marruecos", pts: 6, gf: 4, ga: 2, gd: 2, position: 2 },
    { team: "Corea del Sur", pts: 3, gf: 3, ga: 4, gd: -1, position: 3 },
    { team: "Escocia", pts: 1, gf: 1, ga: 5, gd: -4, position: 4 },
  ],
  matches: [match, { ...match, home_team: "Corea del Sur", away_team: "Escocia", winner: "Escocia" }],
};

export const result = {
  groups: [group],
  round_of_32: [match],
  round_of_16: [{ ...match, home_team: "Argentina", away_team: "Canada", winner: "Argentina" }],
  quarterfinals: [{ ...match, home_team: "Brasil", away_team: "Uruguay", winner: "Brasil" }],
  semifinals: [{ ...match, home_team: "Espana", away_team: "Francia", winner: "Espana" }],
  third_place: { ...match, home_team: "Francia", away_team: "Brasil", winner: "Brasil" },
  final: { ...match, home_team: "Mexico", away_team: "Espana", winner: "Mexico" },
  champion: "Mexico",
};

export const metrics = {
  champion: "Mexico",
  top_scorer: {
    player_name: "Jugador MEX-1",
    team_name: "Mexico",
    goals: 5,
  },
  avg_goals_per_match: 2.8,
  total_goals: 291,
  total_matches: 104,
};

export const scorers = [
  {
    team_name: "Mexico",
    total_goals: 8,
    players: [
      { player_name: "Jugador MEX-1", goals: 5 },
      { player_name: "Jugador MEX-2", goals: 3 },
    ],
  },
];
