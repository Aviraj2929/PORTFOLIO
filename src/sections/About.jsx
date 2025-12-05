import React from "react";
import profile from "../assets/astronaut1.png";

const About = () => {
  return (
    <div
      id="about"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden 
                 flex flex-col items-center justify-center px-6 sm:px-10 md:px-16 py-16"
    >
      {/* 🔵 TOP-LEFT ORB */}
      <div
        className="
          absolute top-[-120px] left-[-120px]
          w-[250px] h-[250px] sm:w-[350px] sm:h-[350px]
          bg-blue-500 rounded-full opacity-40 blur-[130px]
          animate-pulseGlow
        "
      />

      {/* 🔵 MIDDLE ORB */}
      <div
        className="
          absolute top-[45%] left-[45%]
          w-[200px] h-[200px] sm:w-[300px] sm:h-[300px]
          bg-blue-400 rounded-full opacity-30 blur-[120px]
          animate-pulseGlow
        "
      />

      {/* 🔵 BOTTOM-RIGHT ORB */}
      <div
        className="
          absolute bottom-[-120px] right-[-120px]
          w-[280px] h-[280px] sm:w-[420px] sm:h-[420px]
          bg-blue-700 rounded-full opacity-40 blur-[150px]
          animate-pulseGlow
        "
      />

      {/* MAIN HEADING */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-blue-400 z-20 mb-10 tracking-wide text-center">
        About Me
      </h1>

      {/* MAIN CONTENT */}
      <div
        className="
          relative z-20 flex flex-col md:flex-row items-center
          md:items-start gap-10 md:gap-16 w-full max-w-5xl
        "
      >
        {/* LEFT — IMAGE */}
        <img
          src={profile}
          alt="Profile"
          className="
            w-[180px] h-[180px] sm:w-[220px] sm:h-[220px]
            object-cover rounded-xl shadow-lg 
            border border-blue-500/40
          "
        />

        {/* RIGHT — TEXT */}
        <div className="max-w-3xl space-y-6 text-center md:text-left">

          {/* NAME */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-300">
            Aviraj Singh Chhabra
          </h2>

          {/* WEB DEV SECTION */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-2">Web Developer</h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I specialize in creating responsive and visually engaging web
              experiences using modern technologies. I love converting ideas into
              fully functional digital interfaces with clean, efficient, and
              scalable code. My focus is on building websites that are fast,
              intuitive, and delightful to use.
            </p>
          </div>

          {/* CP SECTION */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-2">
              Competitive Programmer
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              As a competitive programmer, solving algorithmic challenges is both
              my passion and discipline. It helps me sharpen logical reasoning,
              think under pressure, and craft optimized solutions. I thrive on
              tackling tough problems and continuously improving my DSA skills.
            </p>
          </div>
        </div>
      </div>

      {/* GLOW ANIMATION */}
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
