import codingImg from "../assets/coding.jpg";
import { ContactContext } from "../context/contact-context.js";
import { useContext } from "react";

export default function Home() {
    //const contactInfo = useContext(ContactContext).contactInfo;
    const contactChange = useContext(ContactContext).handleContact;
    return (
        <>
            <section id="Home" data-scroll-offset="0" className="relative z-10 max-w-7xl mx-auto pt-25 md:pt-15 px-4 md:px-6 py-12 md:py-20 text-center scroll-mt-16 md:scroll-mt-20">
                {/*<div className="backdrop-blur-xl bg-white/10 rounded-2xl md:rounded-3xl p-6 md:p-24 border border-white/20 shadow-2xl">*/}
                <div className="rounded-2xl md:rounded-3xl p-6 md:p-24 shadow-2xl">
                    <img src={codingImg} alt="Coding Image" className="w-24 h-24 md:w-48 md:h-48 lg:w-64 lg:h-64 mx-auto mb-4 md:mb-6 rounded-full object-cover" />
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4">
                        Software Engineer
                    </h2>
                    <p className="text-base md:text-xl text-white/80 mb-6 md:mb-8 max-w-2xl mx-auto px-2">
                        Crafting beautiful, performant web applications with modern technologies.
                        Passionate about clean code and innovative solutions.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 text-sm md:text-base">
                        <a href="https://github.com/Vassilisn" target="_blank" rel="noopener noreferrer" className="backdrop-blur-sm md:backdrop-blur-md bg-white/20 hover:bg-white/30 text-white px-6 md:px-8 py-3 rounded-full transition border border-white/30 flex items-center justify-center gap-2">
                            Github
                        </a>
                        <a href="https://www.linkedin.com/in/vasilisnikas" target="_blank" rel="noopener noreferrer" className="backdrop-blur-sm md:backdrop-blur-md bg-white/20 hover:bg-white/30 text-white px-6 md:px-8 py-3 rounded-full transition border border-white/30 flex items-center justify-center gap-2">
                            LinkedIn
                        </a>
                        <button onClick={contactChange} className="bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 md:px-8 py-3 rounded-full transition flex items-center justify-center gap-2">
                            Contact Me
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}