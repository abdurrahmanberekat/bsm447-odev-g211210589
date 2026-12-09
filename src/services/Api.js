
const API_URL =
  "https://www.freetogame.com/api/games?category=strategy";

// Fetch strategy games from FreeToGame API
export async function fetchStrategyGames() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Oyunlar yüklenemedi.");
    }

    const games = await response.json();

    return games;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}
