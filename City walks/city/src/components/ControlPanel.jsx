import { useState } from "react";
import { cities } from "../data/cities";

export default function ControlPanel({
  setSelectedCity,
  sound,
  setSound,
  dayNight,
  setDayNight,
  beach,
  setBeach, 
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(!open)} className="md:hidden fixed top-6 right-6 z-50 text-white text-3xl">
        ☰
      </button>

      <div className={`fixed md:absolute top-0 md:top-20 left-0 md:left-6 h-full md:h-auto w-72 md:w-80 bg-black/40 backdrop-blur-md
       text-white p-6 md:rounded-2xl transition-transform duration-300 z-40 ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        
        <button className="bg-white text-black px-4 py-2 rounded-lg mb-6 hover:scale-105 transition">
          Home
        </button>

        <div className="space-y-4">
          <Toggle label="City sounds" active={sound} onClick={() => setSound(!sound)}/>

          <Toggle label="Day / Night" active={dayNight} onClick={() => setDayNight(!dayNight)}/>

          <Toggle label="Beach walks" active={beach} onClick={() => setBeach(!beach)}/>
        </div>

        <hr className="my-6 border-white/30" />

        <div className="max-h-[45vh] overflow-y-auto space-y-2 pr-2">
          {cities.map((city) => (
            <p key={city.id} onClick={() => {
             setSelectedCity(city);
             setOpen(false);}}
             
              className="cursor-pointer hover:text-blue-400 transition">
              {city.name}, {city.country}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

function Toggle({ label, active, onClick }) {

  return (
    <div onClick={onClick} className="flex items-center justify-between cursor-pointer group">
      <span className="group-hover:text-blue-300 transition">
        {label}
      </span>

      <div className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-300 ${
        active ? "bg-blue-500" : "bg-gray-400"}`}>

        <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition duration-300 ${
        active ? "translate-x-6" : ""}`}/>

      </div>
    </div>
  );
}