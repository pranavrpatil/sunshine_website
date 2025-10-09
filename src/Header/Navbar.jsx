import logo from "../assets/logo.png";
import "tailwindcss";
import NavLinks from "./NavLinks";
import { useState } from "react";

const Navbar = () => {
  // State to handle the mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="fixed top-0 left-0 w-full h-20 flex items-center justify-between p-6 shadow-lg bg-[#2f2f2f] text-[#b0b0b0] z-50">
      {/* Logo */}
      <div className="logo p-4 w-1/4 flex items-center justify-start">
        <img
          src={logo}
          className="logo h-12 sm:h-16 md:h-18 object-contain"
          alt="sunshine logo"
        />
      </div>

      {/* Navigation Links (Desktop and Mobile) */}
      <div className="hidden md:flex w-1/2 justify-center space-x-6">
        <NavLinks />
      </div>

      {/* Hamburger Icon for Mobile */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)} // Toggle the menu state
          className="text-white focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Contact Button */}
      <div className="contact w-1/4 flex justify-end">
        <button
          className="bg-teal-500 text-white py-2 px-6 rounded-lg text-lg font-medium shadow-xl hover:bg-teal-600 transition-all duration-300 transform hover:scale-105"
          style={{ background: "#ffbd20", color: "#6d6d6d" }}
        >
          Get In Touch
        </button>
      </div>

      {/* Mobile Menu (when isMenuOpen is true) */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-20 left-0 w-full bg-[#2f2f2f] text-[#b0b0b0] shadow-lg py-4 z-40">
          <NavLinks />
        </div>
      )}
    </div>
  );
};

export default Navbar;
