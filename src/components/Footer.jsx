import React from "react";
import { FaGithub } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
const Footer = () => (
  <footer className="bg-gray-900 text-gray-200 py-8">
    <div className="container mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center gap-4 mb-4 md:mb-0">
        <a
          href="mailto:ramanbansal2004@gmail.com"
          className="hover:text-blue-400 transition"
        >
          <i className="fas fa-envelope"></i> ramanbansal2004@gmail.com
        </a>
        <span>Beri, Haryana</span>
      </div>
      <div className="flex gap-4 mb-4 md:mb-0">
        <a
          href="https://github.com/ramanbansal2004"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition text-3xl"
        >
          <FaGithub className="bg-transparent" />
        </a>
        <a
          href="https://linkedin.com/in/ramanbansal"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition text-3xl"
        >
          <BsLinkedin className="bg-transparent" />
        </a>
        {/* Add more social icons as needed */}
      </div>
      <div className="text-sm">
        &copy; {new Date().getFullYear()} Raman Bansal. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
