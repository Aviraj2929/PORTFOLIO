import React from "react";

const OverlayMenu = ({ menuOpen, setMenuOpen }) => {
  return (
    <div
      className={`
        fixed top-0 right-0 h-full w-64
        bg-black/80 backdrop-blur-xl
        text-white z-100
        transition-transform duration-500 ease-in-out
        ${menuOpen ? "translate-x-0" : "translate-x-full"}
      `}
    >
      {/* Close Button */}
      <button
        onClick={() => setMenuOpen(false)}
        className="absolute top-5 right-5 text-3xl hover:scale-110 transition"
      >
        ✕
      </button>

      <div className="mt-24 flex flex-col gap-6 text-xl font-medium px-8">

        <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 transition">
          Home
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 transition">
          About
        </a>

        <a href="#skills" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 transition">
          Skills
        </a>

        <a href="#projects" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 transition">
          Projects
        </a>

        <a href="#achievements" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 transition">
          Achievements
        </a>

        {/* CONTACT SCROLL — NOT A NEW PAGE */}
        <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-blue-400 transition">
          Contact
        </a>

      </div>
    </div>
  );
};

export default OverlayMenu;
