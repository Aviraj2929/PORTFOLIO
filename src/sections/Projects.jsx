import React from "react";
import saas from "../assets/csaas.png"; // add a screenshot of your SaaS app

const Projects = () => {
  return (
    <div
      id="projects"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden
                 flex flex-col items-center justify-center px-6 sm:px-10 md:px-16 py-16"
    >
      {/* 🔵 TOP-LEFT ORB */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-blue-500 rounded-full opacity-40 blur-[130px] animate-pulseGlow" />

      {/* 🔵 BOTTOM-RIGHT ORB */}
      <div className="absolute bottom-[-120px] right-[-120px] w-[380px] h-[380px] bg-blue-700 rounded-full opacity-40 blur-[150px] animate-pulseGlow" />

      {/* HEADING */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-blue-400 z-20 mb-12 tracking-wide">
        Projects
      </h1>

      {/* PROJECT CARD */}
      <div
        className="
          relative z-20 max-w-5xl w-full
          bg-white/5 backdrop-blur-lg
          border border-blue-500/30 rounded-2xl
          p-6 sm:p-8 md:p-10
          flex flex-col md:flex-row gap-10 items-center
          shadow-[0_0_40px_rgba(59,130,246,0.25)]
        "
      >
        {/* LEFT — IMAGE */}
        <img
          src={saas}
          alt="SaaS Project"
          className="
            w-full md:w-[45%]
            rounded-xl border border-blue-500/30
            shadow-lg
          "
        />

        {/* RIGHT — CONTENT */}
        <div className="space-y-5 text-center md:text-left">

          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-300">
            Cloudinary Video SaaS Platform
          </h2>

          <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
            A full-stack SaaS application that allows users to securely upload,
            manage, and stream videos using Cloudinary. The platform supports
            authentication, user-specific content visibility, and optimized
            video delivery with compression and transformations.
          </p>

          {/* TECH STACK */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-blue-400">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {[
                "Next.js",
                "React",
                "Tailwind CSS",
                "Clerk Auth",
                "Prisma",
                "Neon DB",
                "Cloudinary",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4 justify-center md:justify-start pt-4">
            <a
              href="https://cloudinary-image-video-optimizer.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Live Demo
            </a>
            <a
              href="https://github.com/Aviraj2929/cloudinary-image-video-optimizer"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg border border-blue-500/40 text-blue-300 font-semibold hover:bg-blue-500/10 transition"
            >
              GitHub Repo
            </a>
          </div>
        </div>
      </div>

      {/* ANIMATION */}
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

export default Projects;
