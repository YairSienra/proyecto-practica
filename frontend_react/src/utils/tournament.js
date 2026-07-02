export function countTournamentMatches(result) {
  if (!result) return 0;

  return (
    result.groups.reduce((sum, group) => sum + group.matches.length, 0) +
    (result.round_of_32 ?? []).length +
    result.round_of_16.length +
    result.quarterfinals.length +
    result.semifinals.length +
    (result.third_place ? 1 : 0) +
    1
  );
}
