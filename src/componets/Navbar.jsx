import React, { useEffect, useState } from 'react';

export default function Navbar() {
    const [currentHash, setCurrentHash] = useState('');

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            setCurrentHash(hash);
        };

        // Handle initial hash and hash change events
        handleHashChange();
        window.addEventListener('hashchange', handleHashChange);

        // Clean up event listener on component unmount
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);
    return (
        <header>
            <div id="menu" className="fas fa-bars"></div>
            <nav className="navbar">
                <ul>
                    <li className="ml-0"><a className={`${currentHash === '#home' ? 'active' : ''}`} href="#home">Home</a></li>
                    <li><a className={`${currentHash === '#about' ? 'active' : ''}`} href="#about">About</a></li>
                    <li><a className={`${currentHash === '#skills' ? 'active' : ''}`} href="#skills">Skills</a></li>
                    <li><a className={`${currentHash === '#education' ? 'active' : ''}`} href="#education">Education</a></li>
                    <li><a className={`${currentHash === '#work' ? 'active' : ''}`} href="#work">Work</a></li>
                    <li><a className={`${currentHash === '#experience' ? 'active' : ''}`} href="#experience">Experience</a></li>
                </ul>
            </nav>
        </header>
    )
}
