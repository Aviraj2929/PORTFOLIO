import React from "react";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";

const Achievements = () => {
  return (
    <div
      id="achievements"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden px-6 sm:px-10 md:px-16 py-16"
    >
      {/* MAIN HEADING */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-blue-400 mb-12 tracking-wide z-20 relative">
        Achievements
      </h1>

      {/* ORBS */}
      <div className="absolute top-[-150px] left-[-150px] w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] bg-blue-500 opacity-30 blur-[120px] rounded-full animate-pulseGlow"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] bg-blue-700 opacity-30 blur-[120px] rounded-full animate-pulseGlow"></div>
      <div className="absolute top-[45%] right-[25%] w-[180px] h-[180px] sm:w-[250px] sm:h-[250px] bg-blue-300 opacity-20 blur-[100px] rounded-full animate-pulseGlow"></div>

      {/* ACHIEVEMENTS LIST */}
      <div className="relative z-20 max-w-2xl mx-auto space-y-4">

        {/* ICPC */}
        <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-5 rounded-lg border border-blue-500/30 hover:scale-[1.02] transition">
          <h2 className="text-base sm:text-lg font-bold text-gray-300 mb-1">
            ACM ICPC Regionalist '25
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Qualified for ICPC Regionals showing strong teamwork & problem-solving skills.
          </p>
        </div>

        {/* LEETCODE */}
        <a
          href="https://leetcode.com/u/AvirajSingh29/"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white/10 backdrop-blur-lg p-4 sm:p-5 rounded-lg border border-blue-500/30 hover:scale-[1.03] transition"
        >
          <div className="flex items-center gap-3">
            <SiLeetcode className="text-yellow-400 text-xl sm:text-2xl" />
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-white">
                465+ Problems Solved on LeetCode
              </h2>
              <p className="text-gray-300 text-sm sm:text-base">
                Strong foundation in DSA & algorithms.
              </p>
            </div>
          </div>
        </a>

        {/* CODEFORCES */}
        <a
          href="https://codeforces.com/profile/Aviraj29"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white/10 backdrop-blur-lg p-4 sm:p-5 rounded-lg border border-blue-500/30 hover:scale-[1.03] transition"
        >
          <div className="flex items-center gap-3">
            <SiCodeforces className="text-blue-300 text-xl sm:text-2xl" />
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-white">Pupil on Codeforces</h2>
              <p className="text-gray-300 text-sm sm:text-base">
                Actively improving competitive programming skills.
              </p>
            </div>
          </div>
        </a>

        {/* CODECHEF */}
        <a
          href="https://www.codechef.com/users/YOUR_CC_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white/10 backdrop-blur-lg p-4 sm:p-5 rounded-lg border border-blue-500/30 hover:scale-[1.03] transition"
        >
          <div className="flex items-center gap-3">
            <SiCodechef className="text-[#b5895a] text-xl sm:text-2xl" />
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-white">3★ Coder on CodeChef</h2>
              <p className="text-gray-300 text-sm sm:text-base">
                Good consistency and problem-solving performance.
              </p>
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
