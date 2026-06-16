import React from "react";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";
import { FaTrophy } from "react-icons/fa";

const achievements = [
  {
    icon: <FaTrophy className="text-yellow-400 text-xl sm:text-2xl" />,
    title: "ACM ICPC Regionalist 2025",
    subtitle: "AIR 129 at Amritapuri Onsite Regionals",
    link: null,
  },
  {
    icon: <SiCodeforces className="text-blue-300 text-xl sm:text-2xl" />,
    title: "Codeforces Expert — Max Rating 1628",
    subtitle: "1600+ problems solved. Global Rank 565 in Codeforces Round 1103.",
    link: "https://codeforces.com/profile/Aviraj29",
  },
  {
    icon: <SiLeetcode className="text-yellow-400 text-xl sm:text-2xl" />,
    title: "LeetCode Knight — Max Rating 1957",
    subtitle: "465+ problems solved. Strong foundation in DSA & algorithms.",
    link: "https://leetcode.com/u/AvirajSingh29/",
  },
  {
    icon: <SiCodechef className="text-[#b5895a] text-xl sm:text-2xl" />,
    title: "CodeChef 4-Star — Peak Rating 1821",
    subtitle: "Global Ranks 331, 400, 389 in Starters contests.",
    link: "https://www.codechef.com/users/aviraj2906",
  },
  {
icon: <FaTrophy className="text-white text-xl sm:text-2xl" />,
    title: "AtCoder Green Coder — Max Rating 1165",
    subtitle: "Consistent performance across AtCoder contests.",
    link: "https://atcoder.jp/users/Aviraj29",
  },
];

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
        {achievements.map((item, index) =>
          item.link ? (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white/10 backdrop-blur-lg p-4 sm:p-5 rounded-lg border border-blue-500/30 hover:scale-[1.02] transition"
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-gray-300 text-sm sm:text-base">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </a>
          ) : (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg p-4 sm:p-5 rounded-lg border border-blue-500/30 hover:scale-[1.02] transition"
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-gray-300 text-sm sm:text-base">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </div>
          )
        )}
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