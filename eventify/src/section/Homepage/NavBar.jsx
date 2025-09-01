import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function NavBar({token,setToken}) {
  const [isOpen, setIsOpen] = useState(false);
 

  // Handle logout action
  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null) // Immediately update state
  };

 

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold tracking-wide">
              Eventify
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex flex-1 justify-center space-x-6">
            <Link to="/events" className="hover:text-gray-200">
              Events
            </Link>
            <Link to="/myevents" className="hover:text-gray-200">
              My Events
            </Link>
            <Link to="/certificates" className="hover:text-gray-200">
              Certificates
            </Link>
            <Link to="/notifications" className="hover:text-gray-200">
              Notifications
            </Link>
          </div>

          {/* Login/Logout (Desktop) */}
          <div className="hidden md:flex">
            {!token ? (
              <Link
                to="/login"
                className="bg-white text-blue-600 px-3 py-1 rounded-md font-semibold hover:bg-gray-100"
              >
                Login
              </Link>
            ) : (
              <button
                onClick={handleLogOut}
                className="ml-3 bg-red-500 px-3 py-1 rounded-md hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="focus:outline-none">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden px-4 pb-3 space-y-2">
          <Link to="/events" className="block hover:text-gray-200">
            Events
          </Link>
          <Link to="/myevents" className="block hover:text-gray-200">
            My Events
          </Link>
          <Link to="/certificates" className="block hover:text-gray-200">
            Certificates
          </Link>
          <Link to="/notifications" className="block hover:text-gray-200">
            Notifications
          </Link>
          {!token ? (
            <Link
              to="/login"
              className="block bg-white text-blue-600 px-3 py-1 rounded-md font-semibold hover:bg-gray-100"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogOut}
              className="w-full text-left bg-red-500 px-3 py-1 rounded-md hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}