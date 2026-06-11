import { useState } from "react";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";
import Ligue from "./components/Ligue";
import Players from "./components/Players";

const App = () => {
  const [league, setLeague] = useState(39); 

  return (
    <div>
      <Navbar setLeague={setLeague} />
      <Ligue/>
      <Players/>
      <Outlet context={{ league }} />
    </div>
  );
};

export default App;