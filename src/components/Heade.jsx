import React, { useState } from "react";
import logo from "./Gemini_Generated_Image_z220coz220coz220.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Function to handle link click on mobile
  const handleLinkClick = (id) => {
    setMenuOpen(false); // close mobile menu
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" }); // scroll to section
    }
  };

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="FutureCodeHub Logo"
            className="w-12 h-12 rounded-full object-cover border border-gray-200"
          />
          <h1 className="text-xl font-bold text-gray-800">FutureCodeHub</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-gray-600 font-medium">
          {["#home", "#courses", "#projects", "#internship", "#about", "#contact"].map((id, index) => (
            <button
              key={index}
              className="hover:text-blue-600 transition"
              onClick={() => handleLinkClick(id)}
            >
              {id.replace("#", "").charAt(0).toUpperCase() + id.replace("#", "").slice(1)}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col space-y-4 p-6 text-gray-600">
            {["#home", "#courses", "#projects", "#internship", "#about", "#contact"].map((id, index) => (
              <button
                key={index}
                onClick={() => handleLinkClick(id)}
                className="text-left py-2 px-4 rounded-lg hover:bg-blue-100 transition font-medium"
              >
                {id.replace("#", "").charAt(0).toUpperCase() + id.replace("#", "").slice(1)}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;