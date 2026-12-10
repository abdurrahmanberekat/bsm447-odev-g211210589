
export function sortGames(games, order = "asc") {
  const sortedGames = [...games];

  return sortedGames.sort((a, b) => {
    const result = a.title.localeCompare(
      b.title,
      "tr",
      { sensitivity: "base" }
    );

    return order === "desc" ? -result : result;
  });
}
