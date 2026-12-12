
export function getGameDetails(game) {
  if (!game) {
    return null;
  }

  return {
    id: game.id,
    title: game.title || "Bilinmeyen Oyun",
    description: game.short_description || "Açıklama bulunamadı.",
    platform: game.platform || "Bilinmiyor",
    publisher: game.publisher || "Bilinmiyor",
    releaseDate: game.release_date || "Bilinmiyor",
    gameUrl: game.game_url || "",
    thumbnail: game.thumbnail || ""
  };
}
