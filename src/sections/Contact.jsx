import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import astronaut from "../assets/astronaut1.png";

const Contact = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Message sent successfully 🚀");
          formRef.current.reset();
        },
        (error) => {
          console.error(error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <div
      id="contact"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex items-center justify-center px-16 py-10"
    >
      {/* ORBS */}
      <div className="absolute top-[-150px] left-[-150px] w-[350px] h-[350px] bg-blue-500 rounded-full opacity-40 blur-[130px] animate-pulseGlow" />
      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-blue-700 rounded-full opacity-40 blur-[150px] animate-pulseGlow" />

      <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">

        {/* LEFT */}
        <div className="flex justify-center">
          <img
            src={astronaut}
            alt="Astronaut"
            className="w-[300px] rotate-[-8deg] floating-astro drop-shadow-[0_0_40px_rgba(59,130,246,0.6)]"
          />
        </div>

        {/* RIGHT */}
        <div>
          <h1 className="text-5xl font-extrabold text-blue-300 mb-2">
            Let’s Work Together
          </h1>

          <form ref={formRef} onSubmit={sendEmail} className="space-y-4">

            <div>
              <label className="block text-md font-semibold mb-2">Your Email</label>
              <input
                type="email"
                name="user_email"
                required
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-white/10 border border-blue-500/30 rounded-lg outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-md font-semibold mb-2">Your Name</label>
              <input
                type="text"
                name="user_name"
                required
                placeholder="Enter your name"
                className="w-full px-3 py-2 bg-white/10 border border-blue-500/30 rounded-lg outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-md font-semibold mb-2">Explain Your Idea</label>
              <textarea
                name="message"
                required
                placeholder="Describe your project or idea..."
                className="w-full h-32 px-3 py-2 bg-white/10 border border-blue-500/30 rounded-lg outline-none focus:border-blue-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes pulseGlow {
          0% { opacity: 0.35; }
          50% { opacity: 0.55; }
          100% { opacity: 0.35; }
        }
        .animate-pulseGlow {
          animation: pulseGlow 4s ease-in-out infinite;
        }
        .floating-astro {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(-10px) rotate(-8deg); }
          50% { transform: translateY(10px) rotate(-8deg); }
          100% { transform: translateY(-10px) rotate(-8deg); }
        }
      `}</style>
    </div>
  );
};

export default Contact;
