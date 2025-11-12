import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex flex-wrap items-center justify-center gap-4 p-4 bg-gray-100 shadow">
      <Link className="text-blue-500 hover:text-blue-700" to="/">Splash</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/login">Login</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/register">Register</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/dashboard">Dashboard</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/flights">Flights</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/tickets">Tickets</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/users">Users</Link>
      <Link className="text-blue-500 hover:text-blue-700" to="/bookings">Bookings</Link>
    </nav>
  );
};

export default Navbar;
