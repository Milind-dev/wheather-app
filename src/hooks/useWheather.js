import React, { useEffect, useState } from "react";

export default function useWheather(city) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (selectedCity) => {
    const cacheKey = `weather_${selectedCity}`;
    const baseUrl = process.env.REACT_APP_BASE_URL;
    const baseApi = process.env.REACT_APP_API_KEY;

    const cachedData = localStorage.getItem(cacheKey);

    if (cachedData) {
      setData(JSON.parse(cachedData));
      return;
    }

    try {
      const response = await fetch(
        `${baseUrl}${selectedCity}&appid=${baseApi}&units=metric`,
      );
      const result = await response.json();

      if (!response.ok) {
        setError(result);
        setData(null);
        console.log("error message", result.message);
        return;
      }
      setData(result);
      localStorage.setItem(cacheKey, JSON.stringify(result));
    } catch (error) {
      setError("Network Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  return { data, loading, error };
}
