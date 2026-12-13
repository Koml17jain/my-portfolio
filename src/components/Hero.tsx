
import "./Hero.css";

export function Hero() {
    return (
        <main
            id="home"
            className="hero relative flex min-h-[90vh] w-full items-center overflow-hidden px-6 py-16 sm:px-10 lg:px-20"
        >
            <div className="hero-content relative z-10 w-full max-w-5xl">

                <p className="mb-5 text-xs font-bold tracking-[2.5px] text-[var(--accent-light)] sm:text-sm">
                    HELLO, I'M A FULL STACK DEVELOPER
                </p>

                <h1 className="hero-title mb-5 font-extrabold tracking-tight">
                    Building digital experiences
                    <span className="gradient-text block">
                        that make an impact.
                    </span>
                </h1>

                <h2 className="mb-4 text-lg font-semibold text-[var(--accent-light)] sm:text-xl lg:text-2xl">
                    Senior Full Stack Engineer
                </h2>

                <p className="mb-6 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base lg:text-lg">
                    I build scalable web applications, robust backend systems
                    and seamless user experiences using modern technologies.
                </p>

                {/* International Opportunities */}
                <div className="opportunity-badge mb-7">
                    <span className="opportunity-dot" />
                    <span>
                        Open to international opportunities
                    </span>
                    <span className="opportunity-divider">·</span>
                    <span>Relocation & Visa Sponsorship</span>
                </div>

                <div className="mb-9 flex flex-wrap gap-2.5">
                    {[
                        "Angular",
                        "React",
                        "Node.js",
                        "NestJS",
                        "TypeScript",
                        "MongoDB",
                        "Docker",
                        "AWS"
                    ].map((technology) => (
                        <span
                            key={technology}
                            className="tech-badge rounded-full px-3.5 py-1.5 text-xs sm:text-sm"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                    <a href="#projects" className="primary-btn">
                        View Projects <span>↗</span>
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Contact Me
                    </a>
                </div>

            </div>
        </main>
    );
}
