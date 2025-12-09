import { motion } from "framer-motion";
import personalImg from "../assets/me.jpg";

export default function About() {
    const isMobile = window.innerWidth < 768;

    return (
        <section id="About" data-scroll-offset="44" className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-2 md:py-20 text-center scroll-mt-16 md:scroll-mt-20">
            <div

                className="min-h-screen flex flex-col justify-center items-center py-0 md:py-20">
                {!isMobile && <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 1.5, type: "spring", stiffness: 100 }}
                        whileHover={{ y: -10, scale: 1.02 }}
                        className="rounded-2xl md:rounded-3xl p-6 md:p-24 shadow-sm md:shadow-2xl"
                    >
                        <div className="shrink-0 flex justify-center lg:justify-start">
                            <div className="
                                w-48 h-48 
                                md:w-56 md:h-56 
                                lg:w-64 lg:h-64 
                                xl:w-72 xl:h-72
                                rounded-full overflow-hidden
                                border-4 border-white/20 shadow-sm md:shadow-xl
                        ">
                                <img src={personalImg} alt="My picture" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 1.5, type: "spring", stiffness: 100, delay: 0.1 }}
                        className="backdrop-blur-sm md:backdrop-blur-xl bg-white/10 rounded-2xl md:rounded-3xl md:max-w-2xl p-6 md:p-20 border border-white/20 shadow-2xl"
                    >
                        <h2 className="text-xl md:text-4xl font-bold mb-3">About me</h2>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-prose">
                            My name is <b className="text-white text-xl">Vasilis Nikas</b> and I hold an Integrated Master's degree in Computer Science and Engineering, where I built a solid foundation in programming, software systems, and data management. My academic journey sharpened both my analytical thinking and problem-solving skills through practical, team-based projects and independent research.
                        </p>
                        <br />
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-prose">
                            For my thesis, I focused on the implementation and testing of adaptive database indices, exploring how intelligent indexing strategies can improve query performance in dynamic data environments. This project deepened my interest in systems optimization and data-driven technologies.
                        </p>
                    </motion.div>
                </div>}
                {isMobile && <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-12">
                    <div
                        className="rounded-2xl md:rounded-3xl p-6 md:p-24 shadow-2xl"
                    >
                        <div className="shrink-0 flex justify-center lg:justify-start">
                            <div className="
                                w-48 h-48 
                                md:w-56 md:h-56 
                                lg:w-64 lg:h-64 
                                xl:w-72 xl:h-72
                                rounded-full overflow-hidden
                                border-4 border-white/20 shadow-sm md:shadow-xl
                        ">
                                <img src={personalImg} alt="My picture" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                    <div
                        className="backdrop-blur-sm md:backdrop-blur-xl bg-white/10 rounded-2xl md:rounded-3xl md:max-w-2xl p-6 md:p-20 border border-white/20 shadow-2xl"
                    >
                        <h2 className="text-xl md:text-4xl font-bold mb-3">About me</h2>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-prose">
                            My name is <b className="text-white text-xl">Vasilis Nikas</b> and I hold an Integrated Master's degree in Computer Science and Engineering, where I built a solid foundation in programming, software systems, and data management. My academic journey sharpened both my analytical thinking and problem-solving skills through practical, team-based projects and independent research.
                        </p>
                        <br />
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-prose">
                            For my thesis, I focused on the implementation and testing of adaptive database indices, exploring how intelligent indexing strategies can improve query performance in dynamic data environments. This project deepened my interest in systems optimization and data-driven technologies.
                        </p>
                    </div>
                </div>}
            </div>
        </section>
    );
}