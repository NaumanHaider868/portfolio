import React, { useEffect } from 'react';
import Typed from 'typed.js';
import heroImage from '../assets/images/hero1.jpg';

const Profile = () => {
    useEffect(() => {
        const options = {
            strings: ['Full Stack Developer', 'MERN Stack Developer'],
            typeSpeed: 130,
            backSpeed: 130,
            loop: true,
        };
        new Typed('.typing-text', options);

        if (window.particlesJS) {
            window.particlesJS('particles-js', {
                particles: {
                    number: { value: 50 },
                    color: { value: '#ffffff' },
                    shape: {
                        type: 'circle',
                        stroke: { width: 0, color: '#000000' },
                        polygon: { nb_sides: 5 },
                        image: { src: 'img/github.svg', width: 100, height: 100 }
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
        <section className="home" id="home">
            <div className="content">
                <h2>Hi There,<br /> I'm Nauman <span>Haider</span></h2>
                <p>i am <span className="typing-text"></span></p>
                <a href="#about" className="btn"><span>About Me</span>
                    <i className="fas fa-arrow-circle-down"></i>
                </a>
                <div className="socials">
                    <ul className="social-icons">
                        <li><a className="linkedin" aria-label="LinkedIn" href="https://www.linkedin.com/in/nauman-haider-107002295//" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a></li>
                        <li><a className="github" aria-label="GitHub" href="https://labs.riemannsystemsltd.com/naumanhaider" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a></li>
                        <li><a className="twitter" aria-label="Twitter" href="https://twitter.com/jigar_sable" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></a></li>
                        <li><a className="instagram" aria-label="Instagram" href="https://www.instagram.com/naumanh_43/" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a></li>
                    </ul>
                </div>
            </div>
            <div className="image">
                <img draggable="false" className="tilt" src={heroImage} alt="" />
            </div>
        </section>
    );
};

export default Profile;
