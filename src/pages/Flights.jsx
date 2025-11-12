import React, { useState, useEffect } from "react";

const Flights = () => {
  const [flights, setFlights] = useState([]);

  // Load flights from localStorage
  useEffect(() => {
    const storedFlights = JSON.parse(localStorage.getItem("tickets")) || [];
    setFlights(storedFlights);
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Available Flights</h1>

      {flights.length === 0 ? (
        <p className="text-gray-600">No flights available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded shadow-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border">Flight Name</th>
                <th className="py-2 px-4 border">Time</th>
                <th className="py-2 px-4 border">Gate</th>
                <th className="py-2 px-4 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((flight, index) => (
                <tr key={index} className="text-center hover:bg-gray-50">
                  <td className="py-2 px-4 border">{flight.name}</td>
                  <td className="py-2 px-4 border">{flight.time}</td>
                  <td className="py-2 px-4 border">{flight.gate}</td>
                  <td className="py-2 px-4 border">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        flight.status === "On Time"
                          ? "bg-green-500"
                          : flight.status === "Delayed"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {flight.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Flights;
