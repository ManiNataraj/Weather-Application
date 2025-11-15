import React from "react";

function Weather({ data }) {
  return (
    <div className="mt-8 mx-auto max-w-md bg-white shadow-lg rounded-2xl p-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-800">
        {data.location.region}, {data.location.country}
      </h2>
      <p className="text-sm text-gray-500 mt-1">
        {data.location.tz_id} | {data.location.localtime}
      </p>

      <div className="flex flex-col items-center mt-4">
        <img
          src={data.current.condition.icon}
          alt="weather icon"
          className="w-20 h-20"
        />
        <h3 className="text-xl font-medium text-blue-600 mt-2">
          {data.current.condition.text}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mt-6">
        <div className="bg-blue-50 rounded-xl p-3">
          🌡 <strong>{data.current.temp_c}°C</strong>
          <p className="text-xs text-gray-500">Temperature</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-3">
          💧 <strong>{data.current.humidity}%</strong>
          <p className="text-xs text-gray-500">Humidity</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-3">
          🌬 <strong>{data.current.wind_kph} km/h</strong>
          <p className="text-xs text-gray-500">Wind</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-3">
          🕒 <strong>{data.current.last_updated}</strong>
          <p className="text-xs text-gray-500">Last Updated</p>
        </div>
      </div>
    </div>
  );
}

export default Weather;
