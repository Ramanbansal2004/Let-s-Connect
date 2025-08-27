import React, {useEffect, useState} from "react";
import { NavLink } from "react-router-dom";


export const Navbar = ({ onAboutClick, onProjectsClick }) => {
  const [active, setActive]=useState("About");
  const bg="bg-blue-100"
  useEffect(()=>{
    if(active==="About")
    {
      document.getElementById("About").classList.add(bg);
      document.getElementById("Project").classList.remove(bg);
    }
    else
    {
      document.getElementById("About").classList.remove(bg);
      document.getElementById("Project").classList.add(bg);
    }
  })
  return(
     <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur shadow-md">
    <div className="container mx-auto max-w-6xl px-4 py-3 flex justify-between items-center">
      <span className="font-bold text-xl text-blue-700">Raman Bansal</span>
      <ul className="flex gap-8">
        <li>
          <button
            onClick={()=>{
              onAboutClick();
              setActive("About");
            }}
            className="text-gray-700 font-medium px-3 py-2 rounded transition-all duration-200 focus:outline-none cursor-pointer"
            id="About"
          >
            About
          </button>
        </li>
        <li>
          <button
            onClick={()=>{
              onProjectsClick();
              setActive("Projects");
            }}
            className="text-gray-700 font-medium px-3 py-2 rounded transition-all duration-200 focus:outline-none cursor-pointer"
            id="Project"
          >
            Projects
          </button>
        </li>
      </ul>
    </div>
  </nav>
  )
};
export default Navbar;
