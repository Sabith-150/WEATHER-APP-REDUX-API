import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeatherByCity, clear } from "./weatherSlice";

const Weather = () => {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.weather);

  const [city, setCity] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      dispatch(fetchWeatherByCity(city));
    }
  };

  const handleClear = () => {
    dispatch(clear());
    setCity("");
  };

  // ✅ Choose emoji icon
  const getWeatherIcon = (main) => {
    switch (main?.toLowerCase()) {
      case "clear":
        return "☀️";
      case "clouds":
        return "☁️";
      case "rain":
        return "🌧️";
      case "snow":
        return "❄️";
      case "thunderstorm":
        return "⛈️";
      default:
        return "🌤️";
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-500 animate-gradient-xy">
      <div className="bg-white/20 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-md text-white border border-white/30">
        <h1 className="text-3xl font-extrabold text-center mb-6 tracking-wide">
          🌤️ Weather App
        </h1>

        {/* Search form */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-grow rounded-xl px-4 py-2 bg-white/30 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <button
            type="submit"
            className="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-xl hover:bg-yellow-300 transition"
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="bg-gray-500/80 text-white px-4 py-2 rounded-xl hover:bg-gray-400 transition"
          >
            Clear
          </button>
        </form>

        {/* Status messages */}
        {status === "loading" && (
          <p className="text-yellow-300 text-center animate-pulse">Loading...</p>
        )}
        {status === "failed" && (
          <p className="text-red-300 text-center">{error}</p>
        )}

        {/* Weather data */}
        {status === "succeeded" && data && (
          <div className="text-center space-y-6">
            <div className="text-6xl animate-bounce">
              {getWeatherIcon(data.weather?.[0]?.main)}
            </div>

            <h2 className="text-2xl font-bold">
              {data.name}, {data.sys?.country}
            </h2>

            <p className="text-6xl font-extrabold bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text text-transparent animate-pulse">
              {Math.round(data.main?.temp)}°C
            </p>

            <p className="text-lg italic capitalize text-white/80">
              {data.weather?.[0]?.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/20 p-4 rounded-xl">
                <p className="text-sm">💧 Humidity</p>
                <p className="text-xl font-semibold">
                  {data.main?.humidity}%
                </p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <p className="text-sm">🌬️ Wind</p>
                <p className="text-xl font-semibold">
                  {data.wind?.speed} m/s
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
