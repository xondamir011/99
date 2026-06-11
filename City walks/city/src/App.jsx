import { useState } from "react";
import ControlPanel from "./components/ControlPanel";
import { cities } from "./data/cities";
import CityInfo from "./components/CityInfo";
import CityPlayer from "./components/CityPlayer";

export default function App() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [sound, setSound] = useState(true);
  const [dayNight, setDayNight] = useState(true);
  const [beach, setBeach] = useState(false);
  const [mode, setMode] = useState("day");


  return (
     <div className="w-full h-screen relative overflow-hidden">

     {/* <iframe className="absolute w-full h-full" 
     src={`${selectedCity.video}?autoplay=1&mute=1&controls=0&loop=1&playlist=${selectedCity.video.split('/').pop()}`}
      allow="autoplay" allowFullScreen/> */}

      <ControlPanel setSelectedCity={setSelectedCity} sound={sound} setSound={setSound} dayNight={dayNight}
        setDayNight={setDayNight} beach={beach} setBeach={setBeach}/>

      <CityPlayer city={selectedCity} sound={sound} dayNight={dayNight} beach={beach} mode={mode}/>

     <CityInfo city={selectedCity} sound={sound} dayNight={dayNight} beach={beach}/>
  </div>

  );
}