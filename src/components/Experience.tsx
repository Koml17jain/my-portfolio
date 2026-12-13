
import {
    BriefcaseBusiness,
    Code2,
    Users,
    Cloud,
    GitBranch,
    Layers3,
} from "lucide-react";
import "./Experience.css";

const experiences = [
    {
        id: 1,
        company: "TripXL",
        role: "Full Stack Engineer",
        period: "Current",
        type: "Professional Experience",
        description:
            "Building and maintaining scalable travel technology platforms, business applications and internal management systems.",
        responsibilities: [
            "Developing holiday marketplace features, including agent dashboards, lead management, quotations, billing and booking workflows.",
            "Integrating hotel booking systems with DJUBO APIs, including availability, reservations and cancellations.",
            "Working on flight booking integrations, passenger management, payment processing and refund workflows.",
            "Building Angular frontend applications and NestJS backend services with MongoDB.",
            "Managing Docker-based deployments, Jenkins CI/CD pipelines and production application workflows.",
            "Coordinating development activities and contributing to technical decisions and team delivery.",
        ],
        technologies: [
            "Angular",
            "TypeScript",
            "Node.js",
            "NestJS",
            "MongoDB",
            "Docker",
            "AWS",
            "Jenkins",
        ],
        icon: BriefcaseBusiness,
    },

    {
        id: 2,
        company: "Earlier Professional Experience",
        role: "Software Engineer",
        period: "Previous Experience",
        type: "Professional Experience",
        description:
            "Worked across frontend and backend development, building web applications and backend functionality using PHP, MySQL, Angular and Node.js.",
        responsibilities: [
            "Developed server-side application functionality using PHP and MySQL.",
            "Built responsive frontend interfaces using Angular, JavaScript, HTML and CSS.",
            "Worked on backend APIs and application logic using Node.js.",
            "Integrated frontend applications with backend services and database operations.",
            "Contributed to application development, debugging and maintenance across the full development lifecycle.",
        ],
        technologies: [
            "PHP",
            "MySQL",
            "Angular",
            "Node.js",
            "JavaScript",
            "HTML5",
            "CSS3",
        ],
        icon: Code2,
    },

];

const highlights = [
    {
        icon: Layers3,
        title: "Full Stack Engineering",
        description: "Frontend, backend and application architecture.",
    },
    {
        icon: GitBranch,
        title: "System Architecture",
        description: "Microservices, gRPC and distributed systems.",
    },
    {
        icon: Cloud,
        title: "DevOps & Deployment",
        description: "Docker, AWS and CI/CD pipelines.",
    },
    {
        icon: Users,
        title: "Team Collaboration",
        description: "Technical coordination and development ownership.",
    },
];

export function Experience() {
    return (
        <section
            id="experience"
            className="experience-section w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="experience-heading">
                    <div className="section-label">
                        <BriefcaseBusiness size={15} />
                        Career Journey
                    </div>

                    <h2>
                        My Professional <span className="gradient-text">Journey.</span>
                    </h2>

                    <p>
                        Growing through different technologies, building
                        production applications and taking ownership of
                        engineering solutions.
                    </p>
                </div>

                <div className="experience-summary">
                    <div>
                        <span className="experience-summary-number">5+</span>
                        <span className="experience-summary-label">
                            Years of Experience
                        </span>
                    </div>

                    <div className="experience-summary-divider" />

                    <p>
                        From PHP development to modern full-stack engineering,
                        cloud deployments and scalable application architecture.
                    </p>
                </div>

                <div className="experience-timeline">
                    {experiences.map((experience) => {
                        const Icon = experience.icon;

                        return (
                            <article
                                className="experience-item"
                                key={experience.id}
                            >
                                <div className="experience-timeline-marker">
                                    <div className="experience-marker-icon">
                                        <Icon size={19} />
                                    </div>
                                </div>

                                <div className="experience-card">
                                    <div className="experience-card-header">
                                        <div>
                                            <span className="experience-type">
                                                {experience.type}
                                            </span>

                                            <h3>{experience.company}</h3>
                                            <h4>{experience.role}</h4>
                                        </div>

                                        <span className="experience-period">
                                            {experience.period}
                                        </span>
                                    </div>

                                    <p className="experience-description">
                                        {experience.description}
                                    </p>

                                    <div className="experience-responsibilities">
                                        <h5>Key Responsibilities</h5>

                                        {experience.responsibilities.map(
                                            (responsibility) => (
                                                <div
                                                    className="experience-responsibility"
                                                    key={responsibility}
                                                >
                                                    <span className="responsibility-dot" />
                                                    <p>{responsibility}</p>
                                                </div>
                                            )
                                        )}
                                    </div>

                                    <div className="experience-technologies">
                                        {experience.technologies.map(
                                            (technology) => (
                                                <span key={technology}>
                                                    {technology}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="experience-highlights">
                    <div className="experience-highlights-heading">
                        <span>WHAT I BRING</span>
                        <h3>Beyond Writing Code.</h3>
                    </div>

                    <div className="experience-highlights-grid">
                        {highlights.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    className="experience-highlight-card"
                                    key={item.title}
                                >
                                    <Icon size={21} />
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
