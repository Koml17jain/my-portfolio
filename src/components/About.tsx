
import "./About.css";

const highlights = [
    {
        number: "5+",
        title: "Years Experience",
        description: "Building web applications and backend systems.",
    },
    {
        number: "Full Stack",
        title: "Development",
        description: "From responsive interfaces to scalable APIs.",
    },
    {
        number: "Team",
        title: "Collaboration",
        description: "Leading development and working across teams.",
    },
];

export function About() {
    return (
        <section
            id="about"
            className="about-section relative w-full overflow-hidden px-6 py-16 sm:py-20 sm:px-10 lg:px-20"
        >
            <div className="about-glow" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-14">
                    <p className="mb-3 text-sm font-bold tracking-[3px] text-[var(--accent-light)]">
                        GET TO KNOW ME
                    </p>

                    <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                        About <span className="gradient-text">Me.</span>
                    </h2>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Introduction */}
                    <div className="about-content">
                        <h3 className="mb-6 text-2xl font-semibold leading-relaxed sm:text-3xl">
                            Turning complex problems into
                            <span className="text-[var(--accent-light)]">
                                {" "}simple, scalable solutions.
                            </span>
                        </h3>

                        <p className="mb-5 leading-8 text-[var(--muted)]">
                            I'm a Full Stack Engineer with 5+ years of
                            experience building modern web applications,
                            backend services, and scalable software solutions.
                        </p>

                        <p className="mb-5 leading-8 text-[var(--muted)]">
                            My core experience includes Angular, React,
                            TypeScript, Node.js, NestJS, and MongoDB.
                            I enjoy working across the entire development
                            lifecycle, from designing application architecture
                            to building user interfaces and deploying
                            production-ready applications.
                        </p>

                        <p className="leading-8 text-[var(--muted)]">
                            Beyond coding, I have experience with Docker,
                            CI/CD pipelines, microservices, and team
                            collaboration. I focus on writing maintainable
                            code and building systems that can grow with
                            business needs.
                        </p>
                    </div>

                    {/* Highlights */}
                    <div className="grid gap-5 sm:grid-cols-2">
                        {highlights.map((item, index) => (
                            <div
                                key={item.title}
                                className={`about-card p-7 ${index === 0 ? "sm:col-span-2" : ""
                                    }`}
                            >
                                <h3 className="mb-3 text-3xl font-bold gradient-text">
                                    {item.number}
                                </h3>

                                <h4 className="mb-2 text-lg font-semibold">
                                    {item.title}
                                </h4>

                                <p className="text-sm leading-6 text-[var(--muted)]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Core Strengths */}
                <div className="mt-16 border-t border-white/10 pt-10">
                    <h3 className="mb-6 text-lg font-semibold">
                        What I Bring to the Table
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        {[
                            "Scalable Architecture",
                            "Backend Development",
                            "Frontend Engineering",
                            "Microservices",
                            "Docker & CI/CD",
                            "Team Leadership",
                        ].map((skill) => (
                            <span key={skill} className="about-tag">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
