import React from "react";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";

const Achievements = () => {
  return (
    <div
      id="achievements"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden px-16 py-20"
    >
      {/* MAIN HEADING */}
      <h1 className="text-6xl  top-10 font-extrabold text-center text-blue-400 mb-16 tracking-wide z-20 relative">
        Achievements
      </h1>

      {/* GLOWING ORBS */}
      <div className="absolute top-[-200px] left-[-200px] w-[450px] h-[450px] bg-blue-500 opacity-30 blur-[150px] rounded-full animate-pulseGlow"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[450px] h-[450px] bg-blue-700 opacity-30 blur-[150px] rounded-full animate-pulseGlow"></div>
      <div className="absolute top-[40%] right-[30%] w-[300px] h-[300px] bg-blue-300 opacity-20 blur-[120px] rounded-full animate-pulseGlow"></div>

      {/* ACHIEVEMENTS LIST */}
      <div className="relative z-20 max-w-3xl mx-auto space-y-10 text-xl">

        {/* ICPC */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-blue-500/30">
          <h2 className="text-3xl font-semibold text-blue-300 mb-2">ACM ICPC Regionalist '25</h2>
          <p className="text-gray-300">
            Qualified for the prestigious ICPC Regionals demonstrating strong problem-solving and teamwork skills.
          </p>
        </div>

        {/* LEETCODE */}
        <a
          href="https://leetcode.com/YOUR_LEETCODE_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-blue-500/30 hover:scale-[1.02] transition cursor-pointer"
        >
          <div className="flex items-center space-x-4">
            <SiLeetcode className="text-yellow-400 text-4xl" />
            <div>
              <h2 className="text-2xl font-semibold text-white">500+ Problems Solved on LeetCode</h2>
              <p className="text-gray-300 text-lg">Consistent practice in algorithms and data structures.</p>
            </div>
          </div>
        </a>

        {/* CODEFORCES */}
        <a
          href="https://codeforces.com/profile/YOUR_CF_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-blue-500/30 hover:scale-[1.02] transition cursor-pointer"
        >
          <div className="flex items-center space-x-4">
            <SiCodeforces className="text-blue-300 text-4xl" />
            <div>
              <h2 className="text-2xl font-semibold text-white">Pupil on Codeforces</h2>
              <p className="text-gray-300 text-lg">Active participant in contests with improving rank.</p>
            </div>
          </div>
        </a>

        {/* CODECHEF */}
        <a
          href="https://www.codechef.com/users/YOUR_CC_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-blue-500/30 hover:scale-[1.02] transition cursor-pointer"
        >
          <div className="flex items-center space-x-4">
            <SiCodechef className="text-brown-500 text-4xl" />
            <div>
              <h2 className="text-2xl font-semibold text-white">3★ Coder on CodeChef</h2>
              <p className="text-gray-300 text-lg">Strong problem-solving foundation and contest performance.</p>
            </div>
          </div>
        </a>
      </div>

      {/* Glow Animation */}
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

export default Achievements;
