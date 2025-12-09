export default function Contact() {
    return (
        <section id="Contact" className="relative z-10 max-w-7xl mx-auto pt-25 md:pt-30 px-4 md:px-6 py-12 md:py-20 text-center scroll-mt-16 md:scroll-mt-20">
            <div className="backdrop-blur-sm md:backdrop-blur-xl bg-white/10 rounded-2xl md:rounded-3xl p-6 md:p-24 border border-white/20 shadow-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>

                <p className="text-gray-300 mb-8">
                    Want to discuss opportunities or to start a conversation? Send me an email and I'll get back to you as soon as possible.
                </p>

                <a
                    href="https://mail.google.com/mail/?view=cm&to=nikasvasilis13@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-linear-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105"
                >
                    📧 E-mail Me
                </a>
                <p className="text-gray-300 mb-8 mt-8 px-8">
                    Or send me a message via LinkedIn.
                </p>
                <a href="https://www.linkedin.com/in/vasilisnikas" target="_blank" rel="noopener noreferrer" className="inline-block bg-linear-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105">
                    LinkedIn
                </a>
            </div>
        </section>
    );
}