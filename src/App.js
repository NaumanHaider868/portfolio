import React, { useEffect } from "react";
import Profile from "./componets/Profile";
import './assets/css/style.css'
import About from "./componets/About";
import Skills from "./componets/Skills";
import Education from "./componets/Education";
import Projects from "./componets/Projects";
import Experience from "./componets/Experience";
import Footer from "./componets/Footer";
import Navbar from "./componets/Navbar";
function App() {
  useEffect(() => {
    if (window.particlesJS) {
      window.particlesJS('particles-js', {
        particles: {
          number: { value: 50 },
          color: { value: '#ffffff' },
          shape: {
            type: 'circle',
            stroke: { width: 0, color: '#000000' },
            polygon: { nb_sides: 5 },
            // image: { src: 'img/github.svg', width: 100, height: 100 }
          },
          opacity: { value: 0.5, anim: { enable: false } },
          size: { value: 3, anim: { enable: false } },
          line_linked: { enable: false, distance: 150, color: '#ffffff', opacity: 0.4, width: 1 },
          move: { enable: true, speed: 6, direction: 'none', out_mode: 'out', attract: { enable: false } }
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
          },
          modes: {
            grab: { distance: 400, line_linked: { opacity: 1 } },
            bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
            repulse: { distance: 200 },
            push: { particles_nb: 4 },
            remove: { particles_nb: 2 }
          }
        },
        retina_detect: true
      });
    }
  }, []);
  return (
    <>
      <Navbar />
      <div id="particles-js" className="clas"></div>
      <div className="main-div">
        <Profile />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Footer />
      </div>
    </>
  );
}

export default App;
