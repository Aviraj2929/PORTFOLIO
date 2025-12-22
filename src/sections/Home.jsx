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

  // TYPEWRITER EFFECT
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
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex flex-col justify-center"
    >
      <Particlesbackground />

      {/* ORBS */}
      <div className="absolute top-[-150px] left-[-150px] w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] bg-blue-500 opacity-40 blur-[120px] rounded-full animate-pulseGlow"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] bg-blue-700 opacity-40 blur-[140px] rounded-full animate-pulseGlow"></div>

      {/* MAIN LAYOUT */}
      <div className="relative z-20 flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-16 px-6 sm:px-10 lg:px-20 py-20">

        {/* LEFT CONTENT */}
        <div className="flex flex-col space-y-5 max-w-xl text-center md:text-left">

          {/* TYPEWRITER */}
          <motion.h1 className="text-3xl sm:text-4xl font-bold tracking-wide">
            {words[index].substring(0, subIndex)}
            <span className="animate-blink">|</span>
          </motion.h1>

          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold">Hello, I am</h2>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-blue-300 leading-snug">
              Aviraj Singh Chhabra
            </h1>

            <p className="text-sm sm:text-lg leading-relaxed text-gray-300">
              A passionate web developer and competitive programmer who loves
              solving complex problems and building elegant, user-focused digital
              experiences.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-4 py-2 bg-blue-600 rounded-md text-sm font-bold hover:bg-blue-700 transition"
            >
              View My Work
            </a>

            <a
              href="/resumee.pdf"
              target="_blank"
              className="px-4 py-2 border border-blue-400 rounded-md text-sm font-bold hover:bg-blue-600/20 transition"
            >
              Resume
            </a>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex justify-center md:justify-start space-x-6 text-2xl sm:text-3xl pt-3">
            <a href="http://github.com/Aviraj2929" className="hover:text-blue-400 transition"><FaGithub /></a>
            <a href="https://x.com/AVIRAJ26204840" className="hover:text-blue-400 transition"><FaXTwitter /></a>
            <a href="https://www.linkedin.com/in/aviraj-singh-3b996133a/" className="hover:text-blue-400 transition"><FaLinkedin /></a>
          </div>
        </div>

        {/* RIGHT SIDE ASTRONAUT */}
        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <img
            src={astronaut}
            alt="Astronaut"
            className="
              floating-astro
              rotate-[-10deg]
              w-[220px] sm:w-[300px] md:w-[380px] lg:w-[420px]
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
