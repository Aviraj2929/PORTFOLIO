import React from "react";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiSocketdotio,
  SiExpress,
  SiMongodb,
  SiCplusplus,
  SiTypescript,
  SiPostman,
} from "react-icons/si";

import { FaReact, FaNodeJs, FaGitAlt, FaGithub, FaJs, FaKey } from "react-icons/fa";
import vslogo from "../assets/vs.png";

const Skills = () => {
  return (
    <div
      id="skills"
      className="relative w-full min-h-screen bg-black text-white px-6 sm:px-10 md:px-16 py-20 overflow-hidden"
    >
      {/* MAIN HEADING */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-blue-400 mb-14 sm:mb-16 tracking-wide z-20 relative">
        Skills
      </h1>

      {/* SKILLS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 relative z-20">

        {/* FRONTEND */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-[1.03] transition">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-blue-300">Frontend</h2>

          <div className="grid grid-cols-2 gap-6 text-4xl sm:text-5xl">
            <Skill icon={<FaReact className="text-blue-400" />} label="React" />
            <Skill icon={<SiNextdotjs className="text-white" />} label="Next.js" />
            <Skill icon={<SiTailwindcss className="text-cyan-400" />} label="Tailwind CSS" />
            <Skill icon={<SiRedux className="text-purple-400" />} label="Redux" />
          </div>
        </div>

        {/* BACKEND */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-[1.03] transition">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-blue-300">Backend</h2>

          <div className="grid grid-cols-2 gap-6 text-4xl sm:text-5xl">
            <Skill icon={<FaNodeJs className="text-green-500" />} label="Node.js" />
            <Skill icon={<SiExpress className="text-gray-300" />} label="Express" />
            <Skill icon={<SiSocketdotio className="text-white" />} label="Socket.io" />
          </div>
        </div>

        {/* DATABASE */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-[1.03] transition">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-blue-300">Database & Auth</h2>

          <div className="grid grid-cols-2 gap-6 text-4xl sm:text-5xl">
            <Skill icon={<SiMongodb className="text-green-400" />} label="MongoDB" />
            <Skill icon={<FaKey className="text-yellow-400" />} label="JWT" />
            <Skill icon={<SiNextdotjs className="text-white" />} label="NextAuth" />
          </div>
        </div>

        {/* PROGRAMMING */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-[1.03] transition">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-blue-300">Programming</h2>

          <div className="grid grid-cols-2 gap-6 text-4xl sm:text-5xl">
            <Skill icon={<SiCplusplus className="text-blue-400" />} label="C++" />
            <Skill icon={<FaJs className="text-yellow-400" />} label="JavaScript" />
            <Skill icon={<SiTypescript className="text-blue-500" />} label="TypeScript" />
            <Skill icon={<p className="text-3xl">📘</p>} label="DSA" />
          </div>
        </div>

        {/* TOOLS */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-blue-500/30 hover:scale-[1.03] transition">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-blue-300">Tools & Workflow</h2>

          <div className="grid grid-cols-2 gap-6 text-4xl sm:text-5xl">
            <div className="flex flex-col items-center">
              <img src={vslogo} className="w-10 h-10 sm:w-12 sm:h-12" alt="VS Code" />
              <p className="text-sm mt-2">VS Code</p>
            </div>

            <Skill icon={<SiPostman className="text-orange-500" />} label="Postman" />
            <Skill icon={<FaGitAlt className="text-red-500" />} label="Git" />
            <Skill icon={<FaGithub className="text-white" />} label="GitHub" />
          </div>
        </div>

      </div>

      {/* GLOWING ORBS */}
      <div className="absolute top-[-150px] left-[-150px] w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] bg-blue-500 opacity-30 blur-[120px] rounded-full animate-pulseGlow"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] bg-blue-700 opacity-30 blur-[120px] rounded-full animate-pulseGlow"></div>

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

const Skill = ({ icon, label }) => (
  <div className="flex flex-col items-center">
    {icon}
    <p className="text-sm mt-2">{label}</p>
  </div>
);

export default Skills;
