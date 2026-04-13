import React, { useState } from "react";
import { X } from "lucide-react";
import { Heart } from "lucide-react";

const ShowCity = ({ favorites, toggleFavorite }) => {
  // state for popup
  const [popList, setPopList] = useState(false);

  return (
    <div className="show-city-btn mt-auto mb-10 flex items-center justify-start cursor-pointer">
      {popList && (
        <div className="poplist-main fixed inset-0 py-[100px] px-[50px] flex items-start justify-start flex-col bg-black/50 backdrop-blur-lg">
          <h2 className="text-white font-semibold mb-10 w-full text-center text-4xl">
            List of All Favourites Cities
          </h2>
          <div
            className="close-icon w-[30px] h-[30px] fixed right-[50px] top-[50px]"
            onClick={() => setPopList(false)}
          >
            <X className="text-white" />
          </div>
          <div className="list-box relative z-10 w-full">
            <ul class="list-fav flex items-center justify-center gap-4 flex-wrap">
              {favorites.map((favCity, index) => (
                <li
                  key={index}
                  className="relative text-white space-y-1 w-80 p-5 rounded-2xl 
             bg-white/10 backdrop-blur-md 
             border border-white/20 
             shadow-lg space-y-2"
                >
                  <h2 className="text-lg font-semibold pr-8">
                    {favCity?.location?.name}
                    {" , "}
                    <span>{favCity?.location?.region}</span>
                    {" , "}
                    <span>{favCity?.location?.country}</span>
                  </h2>
                  <h3 className="text-lg opacity-80 mt-8">
                    {favCity?.current?.temp_c}&deg;C
                  </h3>

                  <h4 className="text-sm opacity-80 mt-10">
                    Feels Like {favCity?.current?.feelslike_c}&deg;C
                  </h4>

                  <p
                    className="text-sm flex items-center mt-0 justify-start"
                    style={{ transform: "translateY(-5px)" }}
                  >
                    {favCity?.current?.condition?.text}
                    <img
                      className="h-[50px]"
                      src={`https:${favCity?.current?.condition?.icon}`}
                    />
                  </p>
                  <p
                    className="absolute right-5 top-4"
                    onClick={() => toggleFavorite(favCity)}
                  >
                    {
                      <Heart
                        className={`transition 0.5 ease cursor-pointer text-red-500 fill-red-500`}
                      />
                    }
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <div className="container">
        <button onClick={() => setPopList(true)}>
          Show All Favourite Cities
        </button>
      </div>
    </div>
  );
};

export default ShowCity;
