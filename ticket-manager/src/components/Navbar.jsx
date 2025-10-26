import { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Tailwind classes for active/inactive links
  const linkClasses = ({ isActive }) =>
    `text-gray-700 hover:text-blue-600 ${
      isActive ? "text-blue-600 font-bold" : ""
    }`;

  return (
    <nav className="flex items-center py-4 px-6 max-w-[1440px] mx-auto w-full relative">
      {/* Left: Logo */}
      <div className="flex-shrink-0">
        <h1 className="text-2xl font-bold text-blue-600">TicketWave</h1>
      </div>

      {/* Desktop links */}
      <div className="flex-1 justify-center hidden md:flex">
        <div className="flex items-center space-x-6">
          <NavLink to="/" className={linkClasses} end>
            Home
          </NavLink>
          <NavLink to="/auth/login" className={linkClasses}>
            Login
          </NavLink>
          <NavLink to="/auth/signup" className={linkClasses}>
            Register
          </NavLink>
        </div>
      </div>

      {/* Mobile Hamburger */}
      <div className="flex md:hidden ml-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 hover:text-blue-600 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile full-screen menu */}
      {isOpen && (
  <div className="fixed top-0 right-0 h-full w-1/2 bg-white shadow-lg z-50 flex flex-col justify-center items-start p-6 md:hidden transition-transform duration-300 space-y-6">
    <NavLink
      to="/"
      className={linkClasses}
      end
      onClick={() => setIsOpen(false)}
    >
      Home
    </NavLink>
    <NavLink
      to="/auth/login"
      className={linkClasses}
      onClick={() => setIsOpen(false)}
    >
      Login
    </NavLink>
    <NavLink
      to="/auth/signup"
      className={linkClasses}
      onClick={() => setIsOpen(false)}
    >
      Register
    </NavLink>

    {/* Close button */}
    <button
      onClick={() => setIsOpen(false)}
      className="absolute top-6 right-6 text-gray-700 hover:text-blue-600"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  </div>
)}

    </nav>
  );
};

export default Navbar;
