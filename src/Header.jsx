import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaOpencart } from "react-icons/fa";
import { VscAccount } from "react-icons/vsc";
import { UserContext } from "./App";

export default function Header({ totalQuantity }) {
  const { user, setUser } = useContext(UserContext);

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(undefined);
  }

  return (
    <div className="flex items-center justify-between w-full py-2 bg-rose-200 px-4 md:px-8">
      <div>
        <Link to="/" className="w-32 h-14 flex items-center justify-center">
          <img
            src="/logo.png"
            alt="SnowDen Logo"
            className="max-w-full max-h-full object-contain"
          />
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <nav className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="text-black hover:text-gray-700 font-bold text-base">
            Home
          </Link>
          <Link to="/about" className="text-black hover:text-gray-700 font-bold text-base">
            About
          </Link>
          
          {user ? (
            <button onClick={handleLogout} className="text-black hover:text-gray-700 font-bold text-base">
              Logout
            </button>
          ) : (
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
          <Link to={user ? "/profile" : "/login"}> 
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
