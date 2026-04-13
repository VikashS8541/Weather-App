import React from "react";

const Error = ({ message = "City not found" }) => {
  return (
    <div className="weather-list mt-auto">
      <div className="container flex flex-col items-center justify-center text-center py-10">

        {/* Icon */}
        <div className="text-red-500 text-6xl mb-4">⚠️</div>

        {/* Title */}
        <h2 className="text-3xl font-semibold text-white mb-2">
          Oops! Something went wrong
        </h2>

        {/* Message */}
        <p className="text-gray-300 text-lg mb-6">
          {message}
        </p>

        {/* Suggestion */}
        <p className="text-gray-400 text-lg mb-6">
          Try searching for a valid city name.
        </p>

      </div>
    </div>
  );
};

export default Error;