import { motion } from "framer-motion";
import { useState } from "react";
import { scrollToSection } from '../utils/navigation';
import { useActiveSection } from "../hooks/useActiveSection";

import { ContactContext } from "../context/contact-context.js";
import { useContext } from "react";

// This component can be used both for large and small screens 
// but I made a different component for small screens (mobile version)
// so it can be smoother for the user experience
const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const contactInfo = useContext(ContactContext).contactInfo;
    const contactChange = useContext(ContactContext).handleContact;

    let navItems = [
        { name: 'Home'},
        { name: 'About'},
        { name: 'Projects'},
        { name: 'Contact'},
    ];

    if(contactInfo) {
        navItems = [
        { name: 'Go to Home Page'},
    ];
    }

    // Our custom hook to observe user's scrolling and change buttons style based on the section he is currently viewing
    const activeSection = useActiveSection(navItems.map(item => item.name), 250);

    function handleClickNavBar() {
        setIsOpen(prevState => !prevState);
    }

    function handleClickOnMenu(sectionId) {
        if (isOpen) {
            setIsOpen(false);
        }
        if (sectionId === "Contact") {
            contactChange();
            //return;
        }
        if (contactInfo) {
            contactChange();
        }
        scrollToSection(sectionId);
    }

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 w-full z-50 bg-gray-950/90 backdrop-blur-md"
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <a href="https://www.linkedin.com/in/vasilisnikas" target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-white">
                        Vasilis Nikas
                    </a>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => handleClickOnMenu(item.name)}
                                className={`relative px-4 py-2 text-lg font-semibold transition-all duration-300 hover:text-white
                                    ${activeSection === item.name
                                        ? `text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.7)]`
                                        : `text-gray-400 `
                                    }
                                `}

                            >
                                {item.name}
                                {/* Underline effect on buttons */}
                                <div className={`
                                    absolute -bottom-1 left-0 right-0 h-0.5 
                                    transition-all duration-300 origin-left
                                    ${activeSection === item.name
                                        ? 'scale-x-100 bg-linear-to-r from-blue-500 to-purple-500'
                                        : 'scale-x-0 bg-gray-600 group-hover:scale-x-100'
                                    }
                                `} />
                            </button>
                        ))}
                    </div>

                    {/* Information about section currenty viewing */}
                    {!contactInfo && <div className="md:hidden flex items-center gap-2">
                        <span className="text-sm text-gray-300 capitalize px-3 py-1 rounded-full bg-white/5">
                            {activeSection || 'Home'}
                        </span>
                    </div>}
                    {/* Mobile Menu Button */}
                    {!contactInfo && <button
                        className="md:hidden text-2xl"
                        onClick={handleClickNavBar}
                    >
                        {isOpen ? '✕' : '☰'}
                    </button>}
                    {contactInfo && <button onClick={() => handleClickOnMenu("Home")} className="md:hidden text-sm text-white capitalize px-3 py-1 rounded-full bg-white/5">Go to Home Page</button>}
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden mt-4">
                        {navItems.map((item) => (
                            <button
                                key={item.name}
                                className="block py-3 text-lg hover:text-white transition-colors"
                                onClick={() => handleClickOnMenu(item.name)}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </motion.nav>
    );
};

export default NavBar;