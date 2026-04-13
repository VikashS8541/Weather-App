import React from "react";

const Loader = () => {
  return (
    <div className="weather-list mt-auto animate-pulse">
      <div className="container">

        {/* Top Row */}
        <div className="condition flex items-center justify-between gap-3 mb-4">
          <div className="h-10 w-80 bg-gray-600 rounded"></div>
          <div className="h-6 w-40 bg-gray-600 rounded"></div>
        </div>

        {/* Temp Row */}
        <div className="condition flex items-center justify-between gap-3 mb-4">
          <div className="h-[100px] w-40 bg-gray-600 rounded"></div>
          <div className="h-6 w-32 bg-gray-600 rounded"></div>
        </div>

        {/* Feels Like */}
        <div className="h-6 w-52 bg-gray-600 rounded mb-4"></div>

        {/* Condition + Icon */}
        <div className="flex items-center gap-3">
          <div className="h-6 w-40 bg-gray-600 rounded"></div>
          <div className="h-8 w-8 bg-gray-600 rounded-full"></div>
        </div>

      </div>
    </div>
  );
};

export default Loader;
