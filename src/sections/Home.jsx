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

  // Typewriter Effect Logic
  useEffect(() => {
    const currentWord = words[index];
    const speed = deleting ? 50 : 120;

    const timeout = setTimeout(() => {
      setSubIndex((prev) => (deleting ? prev - 1 : prev + 1));

      // start deleting
      if (!deleting && subIndex === currentWord.length) {
        setDeleting(true);
      }

      // switch to next word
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
      className="relative w-full h-screen flex items-center bg-black text-white overflow-hidden"
    >
      <Particlesbackground />

      {/* BACKGROUND ORBS */}
      <div className="absolute top-[-150px] left-[-150px] w-[450px] h-[450px] bg-blue-500 rounded-full opacity-40 blur-[120px] animate-pulseGlow" />
      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-blue-700 rounded-full opacity-40 blur-[120px] animate-pulseGlow" />

      {/* === LEFT MAIN CONTENT === */}
      <div className="absolute left-40 top-[25%] z-20 space-y-6">

        {/* TYPEWRITER TEXT */}
        <motion.h1 className="text-5xl font-bold tracking-wide">
          {words[index].substring(0, subIndex)}
          <span className="animate-blink">|</span>
        </motion.h1>

        {/* INTRO SECTION */}
        <div className="space-y-2">
          <h2 className="text-5xl font-semibold">Hello, I am</h2>

          <h1 className="text-5xl font-extrabold text-blue-300">
            Aviraj Singh Chhabra
          </h1>

          <p className="text-lg max-w-xl text-gray-300 leading-relaxed">
            A passionate web developer and competitive programmer who loves
            solving challenging problems and turning ideas into functional,
            high-quality, and elegant digital experiences.
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex space-x-4 pt-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
          >
            View My Work
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="px-6 py-3 border border-blue-400 rounded-lg text-lg font-semibold hover:bg-blue-600/20 transition"
          >
            Resume
          </a>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex space-x-6 pt-4 text-3xl">
          <a
            href="https://github.com/YOUR_USERNAME"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://x.com/YOUR_USERNAME"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <FaXTwitter />
          </a>

          <a
            href="https://linkedin.com/in/YOUR_USERNAME"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* CURSOR BLINK */}
      <style>{`
        .animate-blink {
          display: inline-block;
          width: 6px;
          animation: blink 0.8s infinite;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>

      {/* RIGHT-SIDE ASTRONAUT IMAGE */}
<div className="absolute right-10 top-[55%] -translate-y-1/2 z-20">
  <img
    src={astronaut}
    alt="Astronaut"
    className="w-[380px] md:w-[450px] lg:w-[500px] drop-shadow-[0_0_40px_rgba(59,130,246,0.5)] floating-astro   rotate-[-10deg]"
  />
</div>

<style>{`
  .floating-astro {
    animation: float 4s ease-in-out infinite;
  }

  @keyframes float {
    0% { transform: translateY(-10px); }
    50% { transform: translateY(10px); }
    100% { transform: translateY(-10px); }
  }
`}</style>

    </section>
  );
};

export default Home;
