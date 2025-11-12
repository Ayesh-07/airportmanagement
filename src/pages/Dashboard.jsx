import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [counts, setCounts] = useState({
    users: 0,
    tickets: 0,
    bookings: 0,
  });

  useEffect(() => {
    // Check logged-in user
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setCurrentUser(storedUser);

    // Load counts from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setCounts({
      users: users.length,
      tickets: tickets.length,
      bookings: bookings.length,
    });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto py-6 px-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-600">
              Welcome to Airport Management System
            </p>
          </div>
          {currentUser && (
            <div className="text-right">
              <p className="text-sm text-gray-600">Signed in as</p>
              <p className="font-medium text-gray-800">{currentUser.name}</p>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Quick action links */}
        <nav className="mb-6 flex flex-wrap gap-3">
          <Link
            to="/users"
            className="px-4 py-2 bg-blue-600 text-white rounded shadow-sm hover:bg-blue-700 transition"
          >
            Manage Users
          </Link>
          <Link
            to="/tickets"
            className="px-4 py-2 bg-indigo-600 text-white rounded shadow-sm hover:bg-indigo-700 transition"
          >
            Manage Tickets
          </Link>
          <Link
            to="/flights"
            className="px-4 py-2 bg-green-600 text-white rounded shadow-sm hover:bg-green-700 transition"
          >
            View Flights
          </Link>
          <Link
            to="/bookings"
            className="px-4 py-2 bg-yellow-500 text-white rounded shadow-sm hover:bg-yellow-600 transition"
          >
            Bookings
          </Link>
        </nav>

        {/* Summary cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <p className="text-sm text-gray-500">Users</p>
            <p className="text-3xl font-bold text-gray-900">{counts.users}</p>
            <p className="text-xs text-gray-400 mt-1">Total registered users</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <p className="text-sm text-gray-500">Tickets</p>
            <p className="text-3xl font-bold text-gray-900">{counts.tickets}</p>
            <p className="text-xs text-gray-400 mt-1">Available tickets / flights</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
            <p className="text-sm text-gray-500">Bookings</p>
            <p className="text-3xl font-bold text-gray-900">{counts.bookings}</p>
            <p className="text-xs text-gray-400 mt-1">Total bookings</p>
          </div>
        </section>

        {/* Quick info */}
        <section className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Quick Info</h2>
          <p className="text-sm text-gray-700">
            Use the links above to manage Users, Tickets, Flights, and Bookings.
            All counts are loaded from localStorage.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
