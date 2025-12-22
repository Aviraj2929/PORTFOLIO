import "./App.css";

import Navbar from "./components/Navbar";
import Projects from "./sections/Projects";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Achievements from"./sections/Achievements";
import Contact from "./sections/Contact";


function App() {
  return (
    <div className="relative gradient text-white min-h-screen">

      {/* Navbar */}
      <Navbar />

      {/* FULL ONE-PAGE WEBSITE */}
      {/* ⬇️ Particles ONLY inside Home.jsx now */}
      <Home id="home" />

      <About id="about" />
      <Skills id="skills" />
    <Projects id="projects"/>
      <Achievements id="achievements" />
     
      <Contact id="contact" />
     
    </div>
  );
}

export default App;
