import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import me from "../assets/IMG_3924.png";
import CodeBackground from "./CodeBackground";

const About = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <div className="container mx-auto max-w-4xl px-4 py-16 flex flex-col items-center">
        <CodeBackground />
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <img
              src={me}
              alt="Raman Bansal Portrait"
              className="w-40 h-40 object-cover rounded-full shadow-lg mb-6 border-4 border-white"
              style={{ aspectRatio: "1/1" }}
            />
            <h1 className="text-gray-900 text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-center leading-tight">
              Raman Bansal
            </h1>
            <p className="text-gray-700 text-lg md:text-xl font-medium mb-6 text-center max-w-xl">
              Full Stack Developer passionate about building scalable web apps and delightful user experiences.
            </p>
            <button
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              onClick={() => setIsOpen(true)}
            >
              View Resume
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
                  onClick={() => setIsOpen(false)}
                  aria-modal="true"
                  role="dialog"
                >
                  <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 40, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-xl shadow-2xl p-8 max-w-md mx-auto flex flex-col items-center"
                    onClick={e => e.stopPropagation()}
                  >
                    <h2 className="text-xl font-bold mb-4 text-gray-900">Resume</h2>
                    <a
                      href="https://drive.google.com/file/d/13D1ZmDhj9pGNyS_vfya4C-Owx-CHVbDh/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white px-5 py-2 rounded font-semibold hover:bg-blue-700 transition mb-2"
                    >
                      Download Resume
                    </a>
                    <button
                      className="mt-2 text-gray-500 hover:text-gray-700"
                      onClick={() => setIsOpen(false)}
                    >
                      Close
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
  );
};

export default About;