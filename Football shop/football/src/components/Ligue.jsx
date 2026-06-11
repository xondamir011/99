import React from 'react'
import { useNavigate } from "react-router-dom";

const Ligue = () => {
  const navigate = useNavigate();

  const goLeague = (id) => {
    navigate(`/?league=${id}`);
  };

  return (
      <div className=''>
       <div className="flex gap-6 justify-center mt-10">
        <button onClick={() => goLeague(39)} className="px-3 py-1 cursor-pointer bg-fuchsia-700 text-white rounded">Premier League</button>
        <button onClick={() => goLeague(140)} className="px-3 py-1 cursor-pointer bg-yellow-500 text-white rounded">LaLiga</button>
        <button onClick={() => goLeague(135)} className="px-3 py-1 cursor-pointer bg-blue-500 text-white rounded">Serie A</button>
        <button onClick={() => goLeague(78)} className="px-3 py-1 cursor-pointer bg-red-700 text-white rounded">Bundesliga</button>
        <button className="px-3 py-1 cursor-pointer bg-blue-950 text-white rounded" onClick={() => goLeague(61)}>Ligue 1</button>
        <button onClick={() => goLeague(305)} className="px-3 py-1 cursor-pointer bg-green-800 text-white rounded">Uzpfl</button>
      </div>
    </div>
  )
}

export default Ligue