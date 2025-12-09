import { useState } from "react";
import { scrollToSection } from '../utils/navigation.js';

import { ContactContext } from "../context/contact-context.js";
import { useContext } from "react";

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
        <nav
            className="fixed top-0 w-full z-50 bg-gray-950/90 backdrop-blur-md"
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <a href="https://www.linkedin.com/in/vasilisnikas" target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-white">
                        Vasilis Nikas
                    </a>                 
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
        </nav>
    );
};

export default NavBar;