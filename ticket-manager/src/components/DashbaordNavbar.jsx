import { logout } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const DashboardNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to landing page after logout
  };

  return (
    <nav className="flex items-center justify-between py-4 px-6 max-w-[1440px] mx-auto w-full bg-white shadow-md rounded-b-2xl">
      {/* Left: logo */}
      <h1 className="text-2xl font-bold text-blue-600">TicketWave</h1>

      {/* Right: Logout button */}
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default DashboardNavbar;
