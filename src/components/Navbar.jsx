import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/fusion.svg";

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-purple-700 font-semibold transition-colors"
      : "text-gray-700 hover:text-purple-700 transition-colors";

  return (
    <nav className="relative flex items-center justify-between px-6 py-4 bg-gray-100 shadow-md">
      {/* Logo + Brand Name */}
      <NavLink to="/" className="flex items-center gap-4">
        <img src={logo} alt="Fusion Craft Logo" className="h-12 w-12 object-contain" />
        <span className="text-xl font-semibold text-gray-800">Fusion Craft Multimedia</span>
      </NavLink>

      {/* Nav Links */}
      <div className="flex items-center gap-6 text-lg relative">
        <NavLink to="/about" className={linkClasses}>About</NavLink>
        <NavLink to="/services" className={linkClasses}>Services</NavLink>
        <NavLink to="/contact" className={linkClasses}>Contact</NavLink>

        {/* More with Dropdown */}
        <div 
          className="relative group"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button className="text-gray-700 hover:text-purple-700 transition-colors cursor-pointer">
            More
          </button>

          {/* Invisible bridge to prevent gap issues */}
          <div className="absolute top-full left-0 w-full h-2 bg-transparent"></div>

          <div className={`absolute right-0 top-full mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-50 transition-all duration-200 ${
            dropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
          }`}>
            <NavLink
              to="/book-online"
              className="block px-4 py-2 text-gray-700 hover:bg-purple-100 hover:text-purple-700 transition-colors duration-150"
            >
              Book Online
            </NavLink>
            <NavLink
              to="/portfolio"
              className="block px-4 py-2 text-gray-700 hover:bg-purple-100 hover:text-purple-700 transition-colors duration-150"
            >
              Portfolio
            </NavLink>
            <NavLink
              to="/blog"
              className="block px-4 py-2 text-gray-700 hover:bg-purple-100 hover:text-purple-700 transition-colors duration-150"
            >
              Blog
            </NavLink>
          </div>
        </div>

        {/* Shopping Cart Icon */}
        <div className="relative cursor-pointer hover:scale-110 transition-transform">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z"
              fill="#8A2BE2"
            />
            <path
              d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z"
              fill="#8A2BE2"
            />
            <path
              d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6"
              stroke="#8A2BE2"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="8" r="8" fill="white" stroke="#8A2BE2" strokeWidth="1" />
            <text x="12" y="11" textAnchor="middle" fontSize="10" fill="#8A2BE2" fontWeight="bold">0</text>
          </svg>
        </div>
      </div>
    </nav>
  );
}