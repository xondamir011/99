import { useState, useEffect } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const API_KEY = "076e71b7f9940aab2d9667f8a16d2405";

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      getWeatherByCoords(lat, lon);
    });
  }, []);

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        alert("Shahar topilmadi");
        return;
      }

      setWeather(data);

      getForecast(data.coord.lat, data.coord.lon);
    } catch (error) {
      console.log(error);
    }
  };

  const getWeatherByCoords = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      setWeather(data);

      getForecast(lat, lon);
    } catch (error) {
      console.log(error);
    }
  };

  const getForecast = async (lat, lon) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    const daily = data.list.filter((item) =>
      item.dt_txt.includes("12:00:00")
    );

    setForecast(daily);
  };

  const getBg = () => {
  if (!weather) return "bg-gray-200";

  const main = weather.weather[0].main;

  switch (main) {
    case "Clear":
      return "bg-gradient-to-br from-yellow-300 to-orange-500";

    case "Rain":
      return "bg-gradient-to-br from-gray-500 to-blue-700";

    case "Snow":
      return "bg-gradient-to-br from-blue-100 to-white";

    case "Clouds":
      return "bg-gradient-to-br from-gray-300 to-gray-500";

    default:
      return "bg-gradient-to-br from-blue-400 to-indigo-600";
  }
};

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-all duration-700 ${getBg()}`}>
      <div className="backdrop-blur-md bg-white/20 border border-white/30 p-6 rounded-2xl shadow-xl w-full max-w-md text-white">

        <h2 className="text-2xl text-primary font-bold mb-4 text-center">🌤 Weather App</h2>

        <div className="flex gap-2 mb-4">
          <input type="text" placeholder="Shahar yozing..."
          className="flex-1 input input-primary p-2 rounded bg-white/30 outline-none text-primary placeholder-primary" value={city}
            onChange={(e) => setCity(e.target.value)}/>

          <button onClick={getWeather} className="bg-white/30 px-4 rounded hover:bg-white/50">🔍</button>
        </div>

        {weather && (
          <div className="text-center mb-5">
            <h3 className="text-xl font-semibold">{weather.name}</h3>

            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" className="mx-auto"/>

            <p className="text-3xl">{weather.main.temp}°C</p>
            <p>{weather.weather[0].description}</p>
          </div>
        )}

        <div className="grid grid-cols-5 gap-2 text-center">
          {forecast.map((day, i) => (
            <div key={i} className="bg-white/20 p-2 rounded">
              <p className="text-sm">{new Date(day.dt_txt).toLocaleDateString()}</p>

              <img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} alt="" className="mx-auto"/>

              <p>{Math.round(day.main.temp)}°</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}