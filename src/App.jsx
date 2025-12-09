//import './App.css'
import {motion} from "framer-motion";
import NavBar from "./components/NavBar.jsx";
import MobileNavBar from "./components/MobileNavBar.jsx";
import Home from "./sections/Home.jsx";
import About from "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
//import { useState } from "react";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";

import { ContactContext } from "./context/contact-context.js";
import { useContext } from "react";


function App() {
  // Moved the state from the App component because I build context so I can use it in any component I want
  /*const [contactTab, setContactTab] = useState(false);

  function handleOpenContact() {
    setContactTab(prevState => !prevState);
  }*/
 const contactTab = useContext(ContactContext).contactInfo;

 const isMobile = window.innerWidth < 768;


  return (
    <div className='relative min-h-screen bg-gray-950 text-white overflow-x-hidden'>
      {/*<NavBar isContactTabClicked={handleOpenContact} isContactOpen={contactTab}/>*/}
      {!isMobile && <NavBar />}
      {isMobile && <MobileNavBar />}
      {/*Using 3 motion.divs for background aesthetic (Disable it in mobiles for better performance)*/}
      {!isMobile && <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 -left-40 w-96 h-96 rounded-full mix-blend-screen filter blur-2xl opacity-20 
                     bg-linear-to-br from-blue-500/40 via-purple-500/30 to-transparent"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-40 -right-40 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-20 
                     bg-linear-to-br from-pink-500/40 via-rose-500/30 to-transparent"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute -bottom-40 left-1/3 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl opacity-20 
                     bg-linear-to-br from-amber-500/40 via-orange-500/30 to-transparent"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
      </div>}
      {!contactTab && 
      <>
      <Home />
      <About />
      <Projects />
      </>}
      {contactTab && <Contact />}
      <Footer />
    </div>
  )
}

export default App
