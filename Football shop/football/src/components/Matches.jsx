import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../api/footballApi";

const Matches = () => {
  const [searchParams] = useSearchParams();
  const league = searchParams.get("league") || 39;
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    getMatches(league);
  }, [league]);

  const getMatches = async (id) => {
    try {
      const res = await api.get(`/fixtures?league=${id}&season=2025`);
      setMatches(res.data.response);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="p-6">
      {matches.map(m => (
        <div key={m.fixture.id}>
          {m.teams.home.name} vs {m.teams.away.name} — {m.goals.home}:{m.goals.away}
        </div>
      ))}
    </div>
  );
};

export default Matches;