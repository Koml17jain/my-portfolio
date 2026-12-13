
import { useState } from "react";
import {
    Code2,
    Server,
    Database,
    Cloud,
    Layers,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";
import "./Skills.css";

const skillCategories = [
    {
        id: "frontend",
        number: "01",
        title: "Frontend Development",
        subtitle: "Crafting beautiful user experiences",
        icon: Code2,
        skills: [
            "Angular",
            "React",
            "TypeScript",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
        ],
    },
    {
        id: "backend",
        number: "02",
        title: "Backend Development",
        subtitle: "Building scalable backend systems",
        icon: Server,
        skills: [
            "Node.js",
            "NestJS",
            "Express.js",
            "REST APIs",
            "Microservices",
            "gRPC",
        ],
    },
    {
        id: "database",
        number: "03",
        title: "Database & Messaging",
        subtitle: "Managing data and communication",
        icon: Database,
        skills: [
            "MongoDB",
            "MySQL",
            "Redis",
            "RabbitMQ",
        ],
    },
    {
        id: "devops",
        number: "04",
        title: "DevOps & Cloud",
        subtitle: "Deploying and scaling applications",
        icon: Cloud,
        skills: [
            "Docker",
            "AWS",
            "Jenkins",
            "CI/CD",
            "Git",
        ],
    },
];

const filters = [
    { label: "All Skills", value: "all" },
    { label: "Frontend", value: "frontend" },
    { label: "Backend", value: "backend" },
    { label: "Database", value: "database" },
    { label: "DevOps", value: "devops" },
];

export function Skills() {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredSkills =
        activeFilter === "all"
            ? skillCategories
            : skillCategories.filter(
                (category) => category.id === activeFilter
            );

    return (
        <section
            id="skills"
            className="skills-section relative w-full overflow-hidden px-6 py-16 sm:py-20 sm:px-10 lg:px-20"
        >
            <div className="skills-glow skills-glow-one" />
            <div className="skills-glow skills-glow-two" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="skills-heading mb-14">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-sm text-[var(--accent-light)]">
                        <Sparkles size={15} />
                        My Technical Expertise
                    </div>

                    <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                        Technologies I{" "}
                        <span className="gradient-text">Work With.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-[var(--muted)]">
                        The tools and technologies I use to engineer
                        scalable applications, build robust backend
                        systems and create seamless user experiences.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="mb-10 flex flex-wrap gap-3">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setActiveFilter(filter.value)}
                            className={`skill-filter ${activeFilter === filter.value
                                ? "active"
                                : ""
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Skill Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filteredSkills.map((category, index) => {
                        const Icon = category.icon;

                        return (

                            <article
                                key={category.id}
                                className="skill-card group"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <div className="skill-icon">
                                        <Icon size={22} strokeWidth={1.8} />
                                    </div>

                                    <span className="skill-number">{category.number}</span>
                                </div>

                                <h3 className="mb-1.5 text-lg font-bold sm:text-xl">
                                    {category.title}
                                </h3>

                                <p className="mb-5 text-xs text-[var(--muted)] sm:text-sm">
                                    {category.subtitle}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span key={skill} className="skill-badge">
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <div className="skill-card-line" />
                            </article>

                        );
                    })}
                </div>

                {/* Bottom Highlight */}
                <div className="skills-footer mt-12 flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div className="flex items-start gap-4">
                        <div className="skill-icon shrink-0">
                            <Layers size={25} />
                        </div>

                        <div>
                            <h3 className="mb-2 text-lg font-bold">
                                Beyond the Code
                            </h3>

                            <p className="text-sm leading-6 text-[var(--muted)]">
                                System design, clean code, problem solving
                                and team collaboration.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {[
                            "System Design",
                            "Team Leadership",
                            "Clean Code",
                        ].map((item) => (
                            <span key={item} className="skill-badge">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
