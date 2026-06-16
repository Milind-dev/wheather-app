import React, { useEffect, useState } from "react";
import useWheather from "../hooks/useWheather";
import dashboardStyle from "./Dashboard.module.css";

export default function Dashboard() {
  const [city, setCity] = useState("Delhi");
  const { data, loading, error } = useWheather(city);

  const cities = [
    "Gwalior",
    "Delhi",
    "Mumbai",
    "Kolkata",
    "Chennai",
    "Bangalore",
    "Hyderabad",
    "Pune",
    "nodata",
  ];

  return (
    <div>
      <div>
        <h1 className={dashboardStyle.dashboardHeader}> Dashboard</h1>
        <select
          className={dashboardStyle.citySelect}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          {cities.map((option) => (
            <option
              className={dashboardStyle.option}
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>
      </div>

      {data && data ? (
        <div className={dashboardStyle.weatherContainer}>
          <div className={dashboardStyle.weatherInfo}>
            <h2> {data.sys?.country}</h2>
            <h2>{data.name}</h2>
            <p>Temperature: {data.main?.temp} °C</p>
            <p>Weather: {data.weather?.[0]?.main}</p>
            <p>Humidity: {data.main?.humidity}%</p>
            <p>Description: {data.weather?.[0]?.description}</p>
            <p>wind speed :- {data.wind?.speed} m/s</p>
          </div>
          <div className={dashboardStyle.weatherDetails}>
            <h2>temp_max - {data.main?.temp} °C</h2>
            <p>temp_max - {data.main?.temp_max} °C</p>
            <p>temp_min - {data.main?.temp_min} °C</p>
            <p>temp_pressure - {data.main?.temp_pressure} °C</p>
          </div>
          <div className={dashboardStyle.weatherDay}>
            <h2>Weather Day : Below 15 °C good or above stay safe </h2>
            <h4>
              {data.main?.temp > 30
                ? "It's a hot day! Stay hydrated."
                : data.main?.temp < 15
                  ? "It's a cold day! Dress warmly."
                  : "The weather is pleasant. Enjoy your day!"}
            </h4>
          </div>
        </div>
      ) : (
        <div>
          <h4>{error?.cod}</h4>
          <h4> {error?.message} </h4>
        </div>
      )}
    </div>
  );
}
