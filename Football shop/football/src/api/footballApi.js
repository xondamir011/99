import axios from "axios";

export const api = axios.create({
  baseURL: "https://v3.football.api-sports.io",
  headers: {
    "x-apisports-key": "Nz3ek6wWecFygD8YddRvtJigxGWBiOYzYBZf0pVMxyxN0NV5Xs9IrQWocaiG"
  }
});

export const getTodayMatches = async (leagueId) => {
  const today = new Date().toISOString().slice(0, 10);
  const res = await api.get(`/fixtures`, {
    params: {
      date: today,
      league: leagueId,
      season: 2025
    }
  });
  return res.data.response;
};
