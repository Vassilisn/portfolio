import { useState } from "react";
import projects from "../data/projects.js";

export default function Projects() {
    const [flippedCards, setFlippedCards] = useState({});

    const handleCardClick = (projectId) => {
        setFlippedCards(prev => ({
            ...prev,
            [projectId]: !prev[projectId]
        }));
    };

    return (
        <section id="Projects" data-scroll-offset="0" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 scroll-mt-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-8 md:mb-12">Projects</h2>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {projects.map((project) => {
                    const isFlipped = flippedCards[project.id] || false;

                    return (
                        <div
                            key={project.id}
                            className="relative cursor-pointer group"
                            onClick={() => handleCardClick(project.id)}
                        >
                            {/* Card Container */}
                            <div className={`
                                relative w-full transition-all duration-700 ease-in-out
                                ${isFlipped ? 'transform-[rotateY(180deg)]' : ''}
                                group-hover:scale-[1.02] group-hover:shadow-2xl
                                min-h-[400px] md:min-h-[450px] lg:h-96  /* Responsive height */
                            `}>

                                {/* Front of Card */}
                                <div className={`
                                    absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-xl
                                    border border-white/20 bg-linear-to-br from-gray-900/90 to-gray-800/90
                                    backdrop-blur-sm flex flex-col
                                    ${isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'}
                                    transition-opacity duration-300
                                `}>
                                    <div className="shrink-0">
                                        <img
                                            src={project.image}
                                            alt={`${project.title} project`}
                                            className="w-full h-32 md:h-36 object-cover"
                                        />
                                    </div>

                                    <div className="flex-1 min-h-0 overflow-y-auto">
                                        <div className="p-4 md:p-6">
                                            <span className="text-cyan-400 text-sm font-semibold">
                                                {project.category}
                                            </span>
                                            <h3 className="text-xl md:text-2xl font-bold text-white mt-2 mb-3">
                                                {project.title}
                                            </h3>
                                            <p className="text-white/70 mb-4 text-sm md:text-base">
                                                {project.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-2 py-1 bg-white/10 rounded-full text-xs md:text-sm text-white/90 border border-white/20"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Back of Card */}
                                <div className={`
                                    absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-xl
                                    border border-white/30 bg-linear-to-br from-cyan-900/30 to-blue-900/30
                                    backdrop-blur-sm flex flex-col rotate-y-180
                                    ${isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                                    transition-opacity duration-300
                                `}>
                                    <div className="flex-1 min-h-0 overflow-y-auto">
                                        <div className="p-4 md:p-6">
                                            <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                                                {project.title}
                                            </h3>
                                            <p className="text-white/90 leading-relaxed mb-6 text-sm md:text-base">
                                                {project.details}
                                            </p>
                                            <div className="flex flex-wrap gap-2 mb-6">
                                                {project.tech.map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-2 py-1 bg-white/20 rounded-full text-xs md:text-sm text-white border border-white/30"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Button for the source code */}
                                    <div className="shrink-0 p-4 md:p-6 pt-0">
                                        <div className="flex gap-3">
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-2 md:py-3 rounded-lg transition-colors text-center flex items-center justify-center gap-1 md:gap-2 text-sm md:text-base"
                                            >
                                                Source
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* See details info for better experience */}
                            {!isFlipped && (
                                <div className="absolute -top-2 right-2 md:-top-3 md:right-3 bg-gray-800/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="hidden md:inline">Click for Details</span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}