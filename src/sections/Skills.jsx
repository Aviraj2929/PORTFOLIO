import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaPython,
} from "react-icons/fa";
import { SiExpress, SiMongodb, SiC, SiCplusplus } from "react-icons/si";

const Skills = () => {
  return (
    <div
      id="skills"
      className="relative w-full min-h-screen bg-black text-white px-16 py-20 overflow-hidden"
    >
      {/* MAIN HEADING */}
      <h1 className="text-6xl  top-10 font-extrabold text-center text-blue-400 mb-16 tracking-wide z-20 relative">
        Skills
      </h1>

      {/* SKILLS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-20">

        {/* FRONTEND */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-105 transition">
          <h2 className="text-3xl font-semibold mb-4 text-blue-300">Frontend</h2>
          <div className="flex flex-wrap gap-6 text-5xl">
            <FaHtml5 className="text-orange-500" title="HTML" />
            <FaCss3Alt className="text-blue-500" title="CSS" />
            <FaJs className="text-yellow-400" title="JavaScript" />
            <FaReact className="text-blue-400" title="React" />
          </div>
        </div>

        {/* BACKEND */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-105 transition">
          <h2 className="text-3xl font-semibold mb-4 text-blue-300">Backend</h2>
          <div className="flex flex-wrap gap-6 text-5xl">
            <FaNodeJs className="text-green-500" title="Node.js" />
            <SiExpress className="text-gray-300" title="Express.js" />
          </div>
        </div>

        {/* DATABASE */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-105 transition">
          <h2 className="text-3xl font-semibold mb-4 text-blue-300">Database</h2>
          <div className="flex gap-6 text-5xl">
            <SiMongodb className="text-green-400" title="MongoDB" />
          </div>
        </div>

        {/* TOOLS */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-105 transition">
          <h2 className="text-3xl font-semibold mb-4 text-blue-300">Tools</h2>
          <div className="flex gap-6 text-5xl">
            <FaDocker className="text-blue-400" title="Docker" />
          </div>
        </div>

        {/* PROGRAMMING LANGUAGES */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-105 transition">
          <h2 className="text-3xl font-semibold mb-4 text-blue-300">Programming Languages</h2>
          <div className="flex flex-wrap gap-6 text-5xl">
            <SiC className="text-gray-200" title="C" />
            <SiCplusplus className="text-blue-400" title="C++" />
            <FaPython className="text-yellow-400" title="Python" />
          </div>
        </div>
      </div>

      {/* GLOWING ORBS */}
      <div className="absolute top-[-200px] left-[-200px] w-[450px] h-[450px] bg-blue-500 opacity-30 blur-[150px] rounded-full animate-pulseGlow"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[450px] h-[450px] bg-blue-700 opacity-30 blur-[150px] rounded-full animate-pulseGlow"></div>
      <div className="absolute top-[40%] right-[30%] w-[300px] h-[300px] bg-blue-300 opacity-20 blur-[120px] rounded-full animate-pulseGlow"></div>

      <style>{`
        @keyframes pulseGlow {
          0% { opacity: 0.3; }
          50% { opacity: 0.55; }
          100% { opacity: 0.3; }
        }

        .animate-pulseGlow {
          animation: pulseGlow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Skills;
