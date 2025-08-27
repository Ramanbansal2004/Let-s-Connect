import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Navbar from "./components/Navbar.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Footer from './components/Footer.jsx';
import {useRef} from 'react';
import "./assets/bg.css";
function App() {
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);

  return (
    <div>
      <Navbar 
        onAboutClick={() => aboutRef.current?.scrollIntoView({ behavior: "smooth" })}
        onProjectsClick={() => projectsRef.current?.scrollIntoView({ behavior: "smooth" })}
      />

      <section ref={aboutRef} className="relative bg-gradient-to-br from-gray-50 via-gray-200 to-gray-100 min-h-screen flex items-center justify-center">
        <About/>
      </section>

      <section ref={projectsRef} id="projects" className="bg-gray-50 py-16">
        <Projects/>
      </section>
      <Footer/>
    </div>
  );
}

export default App;
