import React, { useState, useEffect } from "react";
import Particlesbackground from "../components/Particlesbackground";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import astronaut from "../assets/astronaut1.png";

const words = ["WEB DEVELOPER", "COMPETITIVE PROGRAMMER"];

const Home = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typewriter Logic
  useEffect(() => {
    const currentWord = words[index];
    const speed = deleting ? 50 : 120;

    const timeout = setTimeout(() => {
      setSubIndex((prev) => (deleting ? prev - 1 : prev + 1));

      if (!deleting && subIndex === currentWord.length) {
        setDeleting(true);
      }
      if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex flex-col justify-center px-6 md:px-16"
    >
      <Particlesbackground />

      {/* ORBS */}
      <div className="absolute top-[-180px] left-[-180px] w-[350px] h-[350px] bg-blue-500 opacity-40 blur-[140px] rounded-full animate-pulseGlow"></div>
      <div className="absolute bottom-[-180px] right-[-180px] w-[400px] h-[400px] bg-blue-700 opacity-40 blur-[150px] rounded-full animate-pulseGlow"></div>

      {/* MAIN LAYOUT */}
      <div className="relative z-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* LEFT CONTENT */}
        <div className="flex flex-col space-y-6 max-w-xl md:max-w-2xl">

          {/* TYPEWRITER */}
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide">
            {words[index].substring(0, subIndex)}
            <span className="animate-blink">|</span>
          </motion.h1>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-semibold">Hello, I am</h2>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-blue-300">
              Aviraj Singh Chhabra
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-gray-300 max-w-lg">
              A passionate web developer and competitive programmer who loves
              solving complex problems and building elegant, user-focused digital experiences.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="px-5 py-3 bg-blue-600 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-700 transition"
            >
              View My Work
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="px-5 py-3 border border-blue-400 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-600/20 transition"
            >
              Resume
            </a>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex space-x-6 text-2xl sm:text-3xl pt-3">
            <a href="https://github.com/YOUR_USERNAME" target="_blank" className="hover:text-blue-400 transition"><FaGithub /></a>
            <a href="https://x.com/YOUR_USERNAME" target="_blank" className="hover:text-blue-400 transition"><FaXTwitter /></a>
            <a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank" className="hover:text-blue-400 transition"><FaLinkedin /></a>
          </div>
        </div>

        {/* RIGHT SIDE ASTRONAUT */}
        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <img
            src={astronaut}
            alt="Astronaut"
            className="
              w-[240px] 
              sm:w-[300px] 
              md:w-[380px] 
              lg:w-[460px]
              floating-astro 
              rotate-[-10deg]
            "
          />
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        .animate-blink {
          display: inline-block;
          width: 6px;
          animation: blink 0.7s infinite;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .floating-astro {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(-10px) rotate(-10deg); }
          50% { transform: translateY(10px) rotate(-10deg); }
          100% { transform: translateY(-10px) rotate(-10deg); }
        }
      `}</style>
    </section>
  );
};

export default Home;
