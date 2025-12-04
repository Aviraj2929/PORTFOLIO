import React from "react";
import profile from "../assets/astronaut1.png";

const About = () => {
  return (
    <div
      id="about"
      className="relative w-full h-screen bg-black text-white overflow-hidden px-16 flex flex-col items-center justify-center"
    >
      {/* 🔵 TOP-LEFT ORB */}
      <div
        className="
          absolute top-[-150px] left-[-150px]
          w-[400px] h-[400px]
          bg-blue-500 rounded-full opacity-40 blur-[130px]
          animate-pulseGlow
        "
      />

      {/* 🔵 MIDDLE ORB */}
      <div
        className="
          absolute top-[40%] left-[40%]
          w-[350px] h-[350px]
          bg-blue-400 rounded-full opacity-30 blur-[120px]
          animate-pulseGlow
        "
      />

      {/* 🔵 BOTTOM-RIGHT ORB */}
      <div
        className="
          absolute bottom-[-150px] right-[-150px]
          w-[450px] h-[450px]
          bg-blue-700 rounded-full opacity-40 blur-[150px]
          animate-pulseGlow
        "
      />

      {/* MAIN HEADING */}
      <h1 className="text-6xl  font-extrabold text-blue-400 z-20 mb-12 tracking-wide">
        About Me
      </h1>

      {/* MAIN CONTENT */}
      <div className="relative z-20 flex items-center space-x-14">

        {/* LEFT SIDE — IMAGE */}
        <img
          src={profile}
          alt="Profile"
          className="w-[260px] h-[260px] object-cover rounded-xl shadow-lg border border-blue-500/40"
        />

        {/* RIGHT SIDE — NAME + PARAGRAPHS */}
        <div className="max-w-3xl space-y-6">

          {/* NAME */}
          <h2 className="text-5xl font-extrabold text-blue-300">
            Aviraj Singh Chhabra
          </h2>

          {/* WEB DEVELOPER SECTION */}
          <div>
            <h3 className="text-3xl font-semibold mb-2">Web Developer</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              I specialize in creating responsive and visually engaging web
              experiences using modern technologies. I love converting ideas into
              fully functional digital interfaces with clean, efficient, and
              scalable code. My focus is on building websites that are fast,
              intuitive, and a delight to use.
            </p>
          </div>

          {/* COMPETITIVE PROGRAMMER SECTION */}
          <div>
            <h3 className="text-3xl font-semibold mb-2">Competitive Programmer</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              As a competitive programmer, solving algorithmic challenges is both
              my passion and discipline. It helps me sharpen logical reasoning,
              think under pressure, and craft optimized solutions. I thrive on
              tackling tough problems and continuously improving my DSA skills.
            </p>
          </div>
        </div>
      </div>

      {/* Glow Animation */}
      <style>{`
        @keyframes pulseGlow {
          0% { opacity: 0.35; }
          50% { opacity: 0.55; }
          100% { opacity: 0.35; }
        }
        .animate-pulseGlow {
          animation: pulseGlow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default About;
