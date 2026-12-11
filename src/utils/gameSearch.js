
export function searchGames(games, searchText) {
  if (!searchText.trim()) {
    return games;
  }

  const searchValue = searchText
    .trim()
    .toLocaleLowerCase("tr-TR");

  return games.filter((game) =>
    game.title
      .toLocaleLowerCase("tr-TR")
      .includes(searchValue)
  );
}
