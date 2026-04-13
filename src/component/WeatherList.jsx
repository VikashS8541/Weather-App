import React from "react";
import Loader from "./Loader";
import Error from "./Error";
import { Heart } from "lucide-react";

const WeatherList = ({
  error,
  loader,
  weatherData,
  favorites,
  toggleFavorite,
}) => {
  if (loader) {
    return <Loader />;
  }

  if (error) {
    return <Error message={error} />;
  }

  if (!weatherData) return null;

  return (
    <div className="weather-list mt-auto">
      <div className="container">
        <div className="condition flex items-center justify-between gap-3">
          <h4 className="text-4xl text-white font-semibold leading-tight">
            {weatherData?.location?.name}
            {" , "}
            <span>{weatherData?.location?.region}</span>
            {" , "}
            <span>{weatherData?.location?.country}</span>
          </h4>
          <div className="list flex items-center justify-start gap-4">
            <p className="text-xl text-gray-300 leading-tight font-normal">
              {weatherData?.location?.tz_id}
            </p>
            <p onClick={() => toggleFavorite(weatherData)}>
              {
                <Heart
                  className={`transition 0.5 ease cursor-pointer ${favorites.some((fav) => `${fav.location.name}-${fav.location.region}-${fav.location.country}` === `${weatherData.location.name}-${weatherData.location.region}-${weatherData.location.country}`) ? "text-red-500 fill-red-500" : "text-white"}`}
                />
              }
            </p>
          </div>
        </div>
        <div className="condition flex items-center justify-between gap-3">
          <h2 className="text-[100px] leading-tight text-white font-bold">
            {weatherData?.current?.temp_c}&deg;C
          </h2>
          <p className="text-2xl text-gray-300 leading-tight font-normal">
            {weatherData?.location?.localtime}
          </p>
        </div>
        <p className="text-2xl text-gray-300 leading-tight font-normal">
          {" "}
          Feels Like {weatherData?.current?.feelslike_c}&deg;C
        </p>
        <h6 className="flex items-center justify-start text-2xl text-gray-300 leading-tight mb-3 font-normal">
          {weatherData?.current?.condition?.text}
          <img src={`https:${weatherData?.current?.condition?.icon}`} />
        </h6>
      </div>
    </div>
  );
};

export default WeatherList;
