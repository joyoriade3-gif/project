import React, { useState } from "react";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";
import { IoMdKey } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const LandingPageNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative z-50 px-6 md:px-12 py-6 flex items-center justify-between">

      {/* Logo - Always Visible */}
      <div className="h-10 w-9 overflow-hidden rounded">
        <img
          src="https://appclick.ng/portal/uploads/school_content/admin_logo/1692202493-89741823864dcf5fd4617b!appclick-academy-logo-best-tech-training-center-in-ibadan-lagos-nigeria%20(1).png"
          alt="Company Logo"
          className="h-full w-full object-cover object-left"
        />
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-15">

        {/* Center Links */}
        <ul className="flex gap-12 text-[#1f2b6c] font-medium">
          <li className="hover:text-blue-400 cursor-pointer transition">Home</li>
          <li className="hover:text-blue-400  cursor-pointer transition">About Us</li>
          <li className="hover:text-blue-400 cursor-pointer transition">Services</li>
          <li className="hover:text-blue-400 cursor-pointer transition">We Offer</li>
        </ul>
      </div>

      <div className="hidden md:flex items-center gap-4 px-4">
        {/* Login Button */}
        <Link to="/login">
          <button className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-[#1f2b6c] text-[#1f2b6c] font-medium hover:bg-[#1f2b6c] hover:text-white transition-all duration-300">
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </button>
        </Link>

        {/* Create Account Button */}
        <Link to="/register">
          <button className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-[#1f2b6c] text-white font-medium hover:opacity-90 transition-all duration-300">
            <UserPlus className="w-4 h-4" />
            <span>Sign Up</span>
          </button>
        </Link>
      </div>


      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(true)}
          className="text-[#1f2b6c]"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        {/* Close Button */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="font-semibold text-[#1f2b6c]">Menu</h2>
          <X
            size={24}
            className="cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-col gap-6 px-8 py-8 text-[#1f2b6c] font-medium">
          <li>
            <Link to="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={() => setIsOpen(false)}>
              About Us
            </Link>
          </li>
          <li>
            <Link to="/services" onClick={() => setIsOpen(false)}>
              Services
            </Link>
          </li>
        </ul>

        {/* Divider */}
        <div className="border-t mx-8"></div>

        {/* Auth Buttons */}
        <div className="mt-8 px-8 flex flex-col gap-4">
          <Link to="/login" onClick={() => setIsOpen(false)}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#1f2b6c] text-[#1f2b6c] text-sm font-medium hover:bg-[#1f2b6c] hover:text-white transition-all duration-300">
              <LogIn className="w-4 h-4" />
              Login
            </button>
          </Link>

          <Link to="/register" onClick={() => setIsOpen(false)}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1f2b6c] text-white text-sm font-medium hover:opacity-90 transition-all duration-300">
              <UserPlus className="w-4 h-4" />
              Sign Up
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default LandingPageNavbar;