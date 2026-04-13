import React, { useEffect, useState } from "react";
import SearchBar from "../component/SearchBar";
import WeatherList from "../component/WeatherList";
import weatherApi from "../services/WeatherApi";
import ShowCity from "../component/ShowCity";

const MainApp = () => {
  // State for the Search field
  const [searchInput, setSearchInput] = useState("");

  // Data store in the state from the api
  const [weatherData, setWeatherData] = useState(null);

  // Loader for the skeleton Loading.
  const [loader, setLoader] = useState(false);

  // Error Message
  const [error, setError] = useState(null);

  // side render for the data get from api
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!searchInput.trim()) return;

        setLoader(true);
        setError(null);

        const data = await weatherApi(searchInput);

        if (data?.error) {
          setError(data.error.message);
          setWeatherData(null);
        } else {
          setWeatherData(data);
        }
      } catch (err) {
        console.error(err);
        setError("City not found");
        setWeatherData(null);
      } finally {
        setLoader(false);
      }
    };
    fetchData();
  }, [searchInput]);

  // Another side effect to set the data on the local storage
  useEffect(() => {
    // To set the items
    if (searchInput.trim()) {
      localStorage.setItem("city", searchInput);
    }
  }, [searchInput]);

  // Another side effect to get the data from local storage
  useEffect(() => {
    const saveCity = localStorage.getItem("city");

    if (saveCity) {
      setSearchInput(saveCity);
    }
  }, []);


  // Favourite list state - array of favorite cities
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favorites')) || []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Function to toggle favorite
  const toggleFavorite = (cityData) => {
    const cityKey = `${cityData.location.name}-${cityData.location.region}-${cityData.location.country}`;
    setFavorites(prev => {
      const isFav = prev.some(fav => `${fav.location.name}-${fav.location.region}-${fav.location.country}` === cityKey);
      if (isFav) {
        return prev.filter(fav => `${fav.location.name}-${fav.location.region}-${fav.location.country}` !== cityKey);
      } else {
        return [...prev, cityData];
      }
    });
  };

  console.log(favorites)


  return (
    <div className="main-box flex flex-col py-4 px-4 h-screen">
      <h1 className="text-white mt-auto text-4xl text-center font-semibold mb-6">
        Weather App
      </h1>
      <SearchBar setSearch={setSearchInput} />
      <WeatherList favorites={favorites} toggleFavorite={toggleFavorite} error={error} loader={loader} weatherData={weatherData} />
      <ShowCity favorites={favorites} toggleFavorite={toggleFavorite} weatherData={weatherData}/>
    </div>
  );
};

export default MainApp;
