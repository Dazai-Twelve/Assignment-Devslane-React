import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaOpencart } from "react-icons/fa";
import { VscAccount } from "react-icons/vsc";
import { UserContext } from "./app"; // Added to get user status

export default function Header({ totalQuantity }) {
  // Added from your first file to get user status and the setUser function
  const { user, setUser } = useContext(UserContext);

  // This is the working logout function from your first file
  function handleLogout() {
    localStorage.removeItem("token");
    setUser(undefined);
  }

  return (
    // This is the base layout from your second file
    <div className="flex items-center justify-between w-full py-2 bg-rose-200 px-4 md:px-8">
      {/* Logo */}
      <div>
        <Link to="/" className="w-32 h-14 flex items-center justify-center">
          <img
            src="/logo.png"
            alt="SnowDen Logo"
            className="max-w-full max-h-full object-contain"
          />
        </Link>
      </div>

      {/* Right side content */}
      <div className="flex items-center space-x-4">
        <nav className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="text-black hover:text-gray-700 font-bold text-base">
            Home
          </Link>
          <Link to="/about" className="text-black hover:text-gray-700 font-bold text-base">
            About
          </Link>
          
          {/* This part now changes based on whether the user is logged in */}
          {user ? (
            // If LOGGED IN, show a Logout button
            <button onClick={handleLogout} className="text-black hover:text-gray-700 font-bold text-base">
              Logout
            </button>
          ) : (
            // If LOGGED OUT, show Login and Sign Up links
            <>
              <Link to="/login" className="text-black hover:text-gray-700 font-bold text-base">
                Login
              </Link>
              <Link to="/sign-Up" className="text-black hover:text-gray-700 font-bold text-base">
                Sign Up
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center space-x-4">
          <Link to={user ? "/profile" : "/login"}> {/* Account icon can link to profile if logged in */}
            <VscAccount className="text-4xl text-red-400" />
          </Link>
          <Link to="/cart" className="relative flex items-center justify-center">
            <div className="m-2 text-5xl text-red-400">
              <FaOpencart />
            </div>
            <span className="absolute p-2 text-lg text-red-400 rounded-full">
              {totalQuantity > 0 && (
                <span>{totalQuantity}</span>
              )}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}