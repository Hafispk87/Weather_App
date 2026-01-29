import React, { useState, useEffect } from "react";

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  const fetchWeatherByCity = (cityName) => {
    setLoading(true);
    setError("");

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=0cf3d05c6cb443424f42856d18e090b3`)
      .then(res => res.json())
      .then(data => {
        if (data.cod !== 200) {
          setError("City not found ❌");
          setWeather(null);
        } else {
          setWeather(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Network error ⚠️");
        setLoading(false);
      });
  };

  
  const fetchWeatherByLocation = (lat, lon) => {
    setLoading(true);

    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=0cf3d05c6cb443424f42856d18e090b3`)
      .then(res => res.json())
      .then(data => {
        setWeather(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Location fetch failed ⚠️");
        setLoading(false);
      });
  };

  
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByLocation(
            position.coords.latitude,
            position.coords.longitude
          );
        },
        () => {
          
          fetchWeatherByCity("New York");
          setError("Location permission denied — showing default city");
        }
      );
    } else {
      fetchWeatherByCity("New York");
      setError("Geolocation not supported");
    }
  }, []);

 
  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    fetchWeatherByCity(search);
    setSearch("");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b')"
      }}
    >
      
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-6 w-95 text-white">

        <form onSubmit={handleSearch} className="flex mb-5 gap-2">
          <input
            type="text"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/70 outline-none border border-white/30"
          />
          <button className="bg-white/30 px-4 rounded-lg hover:bg-white/40 transition">
            🔍
          </button>
        </form>

        {loading && <p className="text-center mt-6">Loading weather...</p>}

        {error && <p className="text-yellow-300 text-center mt-3">{error}</p>}

        {weather && !loading && (
          <>
            <h1 className="text-2xl font-bold text-center">
              {weather.name}, {weather.sys.country}
            </h1>

            <div className="flex justify-center mt-3">
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@4x.png`}
                className="w-24"
              />
            </div>

            <h2 className="text-6xl font-extrabold text-center mt-2">
              {Math.round(weather.main.temp)}°C
            </h2>

            <p className="text-center capitalize text-white/80 text-lg">
              {weather.weather?.[0]?.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
              <div className="bg-white/20 rounded-xl p-3 text-center">
                <p className="text-white/70">Feels Like</p>
                <p className="text-lg font-bold">{Math.round(weather.main.feels_like)}°C</p>
              </div>

              <div className="bg-white/20 rounded-xl p-3 text-center">
                <p className="text-white/70">Humidity</p>
                <p className="text-lg font-bold">{weather.main.humidity}%</p>
              </div>

              <div className="bg-white/20 rounded-xl p-3 text-center">
                <p className="text-white/70">Wind</p>
                <p className="text-lg font-bold">{weather.wind.speed} m/s</p>
              </div>

              <div className="bg-white/20 rounded-xl p-3 text-center">
                <p className="text-white/70">Pressure</p>
                <p className="text-lg font-bold">{weather.main.pressure} hPa</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Weather;
