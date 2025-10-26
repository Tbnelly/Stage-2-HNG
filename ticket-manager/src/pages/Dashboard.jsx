import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { getTickets } from "../utils/tickets";
import DashboardNavbar from "../components/DashbaordNavbar";

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, open: 0, in_progress: 0, closed: 0 });

  useEffect(() => {
    const tickets = getTickets();
    const open = tickets.filter(t => t.status === "open").length;
    const in_progress = tickets.filter(t => t.status === "in_progress").length;
    const closed = tickets.filter(t => t.status === "closed").length;
    setStats({ total: tickets.length, open, in_progress, closed });
  }, []);


  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <DashboardNavbar/>

      <main className="flex-1 max-w-[1440px] mx-auto w-full px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
        
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-gray-600">Total Tickets</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total}</p>
          </div>

          <div className="bg-green-100 p-6 rounded-2xl shadow">
            <h3 className="text-gray-600">Open</h3>
            <p className="text-3xl font-bold text-green-700 mt-2">{stats.open}</p>
          </div>

          <div className="bg-amber-100 p-6 rounded-2xl shadow">
            <h3 className="text-gray-600">In Progress</h3>
            <p className="text-3xl font-bold text-amber-700 mt-2">{stats.in_progress}</p>
          </div>

          <div className="bg-gray-200 p-6 rounded-2xl shadow">
            <h3 className="text-gray-600">Closed</h3>
            <p className="text-3xl font-bold text-gray-700 mt-2">{stats.closed}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <Link
            to="/tickets"
            className="bg-blue-600 text-white px-8 py-3 rounded-2xl shadow hover:bg-blue-700 transition"
          >
            Manage Tickets
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
