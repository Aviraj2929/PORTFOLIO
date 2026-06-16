import React from "react";
import saas from "../assets/csaas.png";

const projects = [
  {
    title: "MemRAG — Agentic Memory RAG System",
    description:
      "Built an AI memory system that improves retrieval quality continuously through usage. Unlike static RAG systems, designed a 3-layer architecture (episodic, semantic, short-term) where team feedback dynamically adjusts vector retrieval weights. Features a React dashboard, Slack feedback bot, and Redis-based episodic memory.",
    techStack: ["Node.js", "React", "Qdrant", "Redis", "Groq LLaMA", "Jina Embeddings"],
    live: "https://memrag-ui.vercel.app/",
    github: "https://github.com/Aviraj2929/memrag",
    image: null,
  },
  {
    title: "CP Debug Printer — VS Code Extension",
    description:
      "Built and published a VS Code extension in TypeScript that automates insertion of competitive-programming debug statements directly from the editor. Reached 200+ marketplace acquisitions after public release on the VS Code Marketplace.",
    techStack: ["TypeScript", "VS Code API"],
    live: "https://marketplace.visualstudio.com/manage/publishers/aviraj29/extensions/cp-debug-printer/hub?_a=acquisition",
    github: "https://github.com/Aviraj2929/cp-debug-printer",
    image: null,
  },
  {
    title: "Lagwatch — Real-Time Input Lag Detector",
    description:
      "Built a desktop tool measuring per-device input latency with microsecond precision using Windows Raw Input API. Features an abstract OOP architecture with InputDevice base class, real-time polling rate detection (125/500/1000Hz), and an ImGui + DirectX11 GUI with live latency bars and spike detection.",
    techStack: ["C++17", "ImGui", "DirectX11", "Windows Raw Input API"],
    live: null,
    github: "https://github.com/Aviraj2929/lagwatch",
    download: "https://github.com/Aviraj2929/lagwatch/releases/download/v1.0/lagwatch.exe",
    image: null,
  },
  {
    title: "Cloudinary Video SaaS Platform",
    description:
      "A full-stack SaaS application that allows users to securely upload, manage, and stream videos using Cloudinary. The platform supports authentication, user-specific content visibility, and optimized video delivery with compression and transformations.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Clerk Auth", "Prisma", "Neon DB", "Cloudinary"],
    live: "https://cloudinary-image-video-optimizer.vercel.app/",
    github: "https://github.com/Aviraj2929/cloudinary-image-video-optimizer",
    image: saas,
  },
];

const Projects = () => {
  return (
    <div
      id="projects"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden
                 flex flex-col items-center px-6 sm:px-10 md:px-16 py-16"
    >
      {/* TOP-LEFT ORB */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-blue-500 rounded-full opacity-40 blur-[130px] animate-pulseGlow" />

      {/* BOTTOM-RIGHT ORB */}
      <div className="absolute bottom-[-120px] right-[-120px] w-[380px] h-[380px] bg-blue-700 rounded-full opacity-40 blur-[150px] animate-pulseGlow" />

      {/* HEADING */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-blue-400 z-20 mb-12 tracking-wide">
        Projects
      </h1>

      {/* PROJECT CARDS */}
      <div className="relative z-20 max-w-5xl w-full flex flex-col gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="
              bg-white/5 backdrop-blur-lg
              border border-blue-500/30 rounded-2xl
              p-6 sm:p-8 md:p-10
              flex flex-col md:flex-row gap-10 items-center
              shadow-[0_0_40px_rgba(59,130,246,0.25)]
            "
          >
            {/* IMAGE — only show if exists */}
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                className="w-full md:w-[45%] rounded-xl border border-blue-500/30 shadow-lg"
              />
            )}

            {/* CONTENT */}
            <div className={`space-y-5 text-center md:text-left ${!project.image ? "w-full" : ""}`}>

              {/* NUMBER BADGE */}
              <span className="text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/30 px-3 py-1 rounded-full">
                Project {index + 1}
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-300 mt-2">
                {project.title}
              </h2>

              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div>
                <h3 className="text-xl font-semibold mb-2 text-blue-400">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  {project.techStack.map((tech) => (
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
              <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                  >
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-lg border border-blue-500/40 text-blue-300 font-semibold hover:bg-blue-500/10 transition"
                  >
                    GitHub Repo
                  </a>
                )}
                {project.download && (
                  <a
                    href={project.download}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                  >
                    Download .exe
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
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