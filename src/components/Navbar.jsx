import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import OverlayMenu from "./OverlayMenu";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Overlay menu */}
      <OverlayMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <nav
        className="
          fixed top-0 left-0 w-full z-50
          px-6 py-4 flex items-center justify-between
          bg-transparent backdrop-blur-md
        "
      >
        {/* LEFT: Logo + Name */}
        <div className="flex items-center gap-3">
          <img src={Logo} alt="Logo" className="w-30 h-20 object-contain" />
          <span className="text-xl font-semibold tracking-wide">AVIRAJ</span>
        </div>

        {/* MIDDLE: Hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="text-3xl cursor-pointer hover:scale-110 transition"
        >
          <FaBars />
        </button>

        {/* RIGHT: Reach Out button */}
        <button
          onClick={() => {
            const contactSection = document.getElementById("contact");
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="
            px-6 py-2 
            bg-gradient-to-r from-blue-500 to-purple-600
            hover:from-purple-600 hover:to-blue-500 
            rounded-full text-white font-medium
            transition-all duration-300 shadow-md
            hover:shadow-lg hover:scale-105
          "
        >
          Reach Out
        </button>
      </nav>
    </>
  );
};

export default Navbar;
