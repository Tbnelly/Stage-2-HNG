import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"
import Footer from "../components/Footer";
import { toast } from "react-toastify";
import {
  getTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../utils/tickets";

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", status: "open" });
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setTickets(getTickets());
  }, []);

  const validate = () => {
    const err = {};
    if (!form.title.trim()) err.title = "Title is required.";
    if (!["open", "in_progress", "closed"].includes(form.status))
      err.status = "Status must be open, in_progress, or closed.";
    return err;
  };

  const resetForm = () => {
    setForm({ title: "", description: "", status: "open" });
    setEditId(null);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    if (editId) {
      updateTicket(editId, form);
      toast.success("Ticket updated successfully!");
    } else {
      createTicket(form);
      toast.success("Ticket created successfully!");
    }

    setTickets(getTickets());
    resetForm();
  };

  const handleEdit = (ticket) => {
    setEditId(ticket.id);
    setForm({
      title: ticket.title,
      description: ticket.description || "",
      status: ticket.status,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      deleteTicket(id);
      setTickets(getTickets());
      toast.success("Ticket deleted successfully!");
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-800";
      case "in_progress":
        return "bg-amber-100 text-amber-800";
      case "closed":
        return "bg-gray-200 text-gray-700";
      default:
        return "bg-gray-100";
    }
  };

  const navigate = useNavigate();


  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      <main className="flex-1 max-w-[1440px] mx-auto w-full px-6 py-10">
        {/* Back to Dashboard Button */}
  <div className="mb-6">
    <button
      onClick={() => navigate("/dashboard")}
      className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition"
    >
      ← Back to Dashboard
    </button>
  </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Ticket Management</h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow mb-10 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500"
              rows="3"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
            <select
              className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            {errors.status && <p className="text-red-500 text-sm mt-1">{errors.status}</p>}
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
            >
              {editId ? "Update Ticket" : "Create Ticket"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded-xl hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Ticket List */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tickets.length === 0 ? (
            <p className="text-gray-600">No tickets yet. Create one above!</p>
          ) : (
            tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-white p-6 rounded-2xl shadow relative hover:shadow-lg transition"
              >
                <span
                  className={`absolute top-3 right-3 text-xs font-medium px-3 py-1 rounded-full ${statusColor(
                    ticket.status
                  )}`}
                >
                  {ticket.status.replace("_", " ")}
                </span>
                <h3 className="text-lg font-semibold text-gray-800">{ticket.title}</h3>
                {ticket.description && (
                  <p className="text-gray-600 mt-2 text-sm">{ticket.description}</p>
                )}

                <div className="flex space-x-3 mt-4">
                  <button
                    onClick={() => handleEdit(ticket)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ticket.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Tickets;
