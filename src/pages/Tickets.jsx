import React, { useState, useEffect } from "react";

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [gate, setGate] = useState("");
  const [status, setStatus] = useState("On Time");
  const [editingIndex, setEditingIndex] = useState(null);

  // Load tickets from localStorage
  useEffect(() => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(storedTickets);
  }, []);

  // Save tickets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !time || !gate) return alert("Please fill all fields");

    const ticketData = { name, time, gate, status };

    if (editingIndex !== null) {
      const updatedTickets = [...tickets];
      updatedTickets[editingIndex] = ticketData;
      setTickets(updatedTickets);
      setEditingIndex(null);
    } else {
      setTickets([...tickets, ticketData]);
    }

    setName("");
    setTime("");
    setGate("");
    setStatus("On Time");
  };

  const handleEdit = (index) => {
    const ticket = tickets[index];
    setName(ticket.name);
    setTime(ticket.time);
    setGate(ticket.gate);
    setStatus(ticket.status);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      setTickets(tickets.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Manage Tickets</h1>

      {/* Ticket Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 flex flex-col gap-3 bg-white p-4 rounded shadow"
      >
        <input
          type="text"
          placeholder="Flight Name"
          className="border p-2 rounded focus:outline-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Time (e.g., 10:30 AM)"
          className="border p-2 rounded focus:outline-blue-500"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <input
          type="text"
          placeholder="Gate"
          className="border p-2 rounded focus:outline-blue-500"
          value={gate}
          onChange={(e) => setGate(e.target.value)}
        />
        <select
          className="border p-2 rounded focus:outline-blue-500"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>On Time</option>
          <option>Delayed</option>
          <option>Cancelled</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {editingIndex !== null ? "Update Ticket" : "Add Ticket"}
        </button>
      </form>

      {/* Ticket List */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border">Flight Name</th>
              <th className="py-2 px-4 border">Time</th>
              <th className="py-2 px-4 border">Gate</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-600">
                  No tickets found.
                </td>
              </tr>
            ) : (
              tickets.map((ticket, index) => (
                <tr key={index} className="text-center hover:bg-gray-50">
                  <td className="py-2 px-4 border">{ticket.name}</td>
                  <td className="py-2 px-4 border">{ticket.time}</td>
                  <td className="py-2 px-4 border">{ticket.gate}</td>
                  <td className="py-2 px-4 border">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        ticket.status === "On Time"
                          ? "bg-green-500"
                          : ticket.status === "Delayed"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="py-2 px-4 border space-x-2">
                    <button
                      onClick={() => handleEdit(index)}
                      className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                    >
                      Edit
                    </button>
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

export default Tickets;
