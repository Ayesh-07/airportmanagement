import React, { useState, useEffect } from "react";

const Bookings = () => {
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");

  // Load data from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setUsers(storedUsers);
    setTickets(storedTickets);
    setBookings(storedBookings);
  }, []);

  // Save bookings whenever they change
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const handleBooking = (e) => {
    e.preventDefault();
    if (!selectedUser || !selectedTicket)
      return alert("Select user & ticket");

    const newBooking = { user: selectedUser, ticket: selectedTicket };
    setBookings([...bookings, newBooking]);
    setSelectedUser("");
    setSelectedTicket("");
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      setBookings(bookings.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">
        Manage Bookings
      </h1>

      {/* Booking Form */}
      <form
        onSubmit={handleBooking}
        className="mb-6 flex flex-col gap-3 bg-white p-4 rounded shadow"
      >
        <select
          className="border p-2 rounded focus:outline-blue-500"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">Select User</option>
          {users.map((user, i) => (
            <option key={i} value={user.name}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded focus:outline-blue-500"
          value={selectedTicket}
          onChange={(e) => setSelectedTicket(e.target.value)}
        >
          <option value="">Select Ticket</option>
          {tickets.map((ticket, i) => (
            <option key={i} value={ticket.name}>
              {ticket.name} | {ticket.time} | Gate: {ticket.gate}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
        >
          Add Booking
        </button>
      </form>

      {/* Booking List */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border">User</th>
              <th className="py-2 px-4 border">Ticket</th>
              <th className="py-2 px-4 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-600">
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking, index) => (
                <tr key={index} className="text-center hover:bg-gray-50">
                  <td className="py-2 px-4 border">{booking.user}</td>
                  <td className="py-2 px-4 border">{booking.ticket}</td>
                  <td className="py-2 px-4 border space-x-2">
                    <button
                      onClick={() => handleDelete(index)}
                      className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;
