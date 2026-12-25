import {
    ArrowUpRight,
    TrendingUp,
    ExternalLink,
    BookOpen,
    Workflow,
    Plane,
    Hotel,
    BriefcaseBusiness,
    Layers3,
    Container,
    ShieldCheck,
    GitBranch,
    Boxes,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "./Projects.css";

interface FeaturedProject {
    number: string;
    title: string;
    category: string;
    description: string;
    contribution: string;
    technologies: string[];
    features: string[];
    icon: LucideIcon;
    accent: string;
    website?: string;
    linkLabel?: string;
}

interface GithubProject {
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
    icon: LucideIcon;
    accent: string;
}

const featuredProjects: FeaturedProject[] = [
    {
        number: "01",
        title: "Neelkanth Publishers",
        category: "E-commerce Platform",
        description:
            "An online publishing platform with customer-facing shopping experiences and a dedicated administration system.",
        contribution:
            "Worked on third-party payment integration, Google OAuth authentication, order management and admin dashboard functionality.",
        technologies: [
            "Angular",
            "Node.js",
            "NestJS",
            "MongoDB",
            "OAuth",
            "Payment Gateway",
        ],
        features: [
            "Google OAuth authentication",
            "Third-party payment integration",
            "Order and user management",
            "Administrative dashboard",
        ],
        icon: BookOpen,
        accent: "purple",
        website: "https://neelkanthpublishers.com/",
    },
    {
        number: "02",
        title: "1Team",
        category: "Task & Workflow Management SaaS",
        description:
            "A multi-organization task management platform designed to coordinate teams, projects and business workflows.",
        contribution:
            "Worked on organization management, role-based access, task workflows, scheduling and chat-based task creation.",
        technologies: [
            "Angular",
            "Node.js",
            "NestJS",
            "MongoDB",
            "TypeScript",
        ],
        features: [
            "Multiple organizations and workflows",
            "Owner, manager and user roles",
            "Scheduled tasks and task ownership",
            "Chat-based task creation with mentions",
        ],
        icon: Workflow,
        accent: "blue",
        website: "https://1team.ai/",
    },
    {
        number: "03",
        title: "Holiday Marketplace",
        category: "Travel & Marketplace Platform",
        description:
            "A holiday marketplace with an operational workflow connecting customer enquiries, agents, quotations and bookings.",
        contribution:
            "Worked on the agent and admin panels for managing leads, creating quotations, billing and tracking customer decisions.",
        technologies: [
            "Angular",
            "Node.js",
            "NestJS",
            "MongoDB",
            "REST APIs",
        ],
        features: [
            "Lead assignment and lifecycle tracking",
            "Quotation creation and billing",
            "Quote acceptance and next-step tracking",
            "Dormant lead management",
        ],
        icon: BriefcaseBusiness,
        accent: "orange",
        website: "https://tripxl.com/",
    },
    {
        number: "04",
        title: "Udaan Hotels",
        category: "Hotel Booking & Management",
        description:
            "A hotel booking platform with an administration panel and third-party inventory and reservation integration.",
        contribution:
            "Worked on hotel listing administration and DJUBO API integration for availability, booking and cancellation workflows.",
        technologies: [
            "Angular",
            "Node.js",
            "NestJS",
            "MongoDB",
            "DJUBO API",
        ],
        features: [
            "Hotel listing management",
            "Third-party availability checks",
            "Booking management",
            "Cancellation workflows",
        ],
        icon: Hotel,
        accent: "green",
        website: "https://udaanhotels.com/",
    },
    {
        number: "05",
        title: "Flight Booking Platform",
        category: "Travel Technology",
        description:
            "A flight booking system connecting external flight services with customer booking and internal administrative workflows.",
        contribution:
            "Worked on flight API integration, passenger and booking workflows, payment and refund handling, and administration features.",
        technologies: [
            "Angular",
            "Node.js",
            "NestJS",
            "MongoDB",
            "Flight APIs",
            "Razorpay",
        ],
        features: [
            "Flight search and booking integration",
            "Passenger information management",
            "Booking and payment workflows",
            "Refund processing and administration",
        ],
        icon: Plane,
        accent: "cyan",
    },
    {
        number: "06",
        title: "Mini Morning Brief",
        category: "Personal Project · Stock Analytics",
        description:
            "A watchlist dashboard that turns daily prices for eight fictional stocks into short, factual market briefs.",
        contribution:
            "Built the dashboard, API and Python importer. Wrote and tested the rules for price moves, volume spikes and 20-day highs and lows.",
        technologies: [
            "Next.js",
            "TypeScript",
            "NestJS",
            "PostgreSQL",
            "Python",
            "Docker",
        ],
        features: [
            "Watchlist and historical briefs",
            "21-session price charts",
            "Flags ranked by severity",
            "CSV validation and duplicate detection",
        ],
        icon: TrendingUp,
        accent: "purple",
        website: "https://mini-morning-brief-peach.vercel.app/",
        linkLabel: "Live Demo",
    },
];

const githubProjects: GithubProject[] = [
    {
        title: "Marketplace Microservice",
        description:
            "A multi-service marketplace architecture exploring service communication, booking workflows and distributed backend systems.",
        technologies: [
            "NestJS",
            "gRPC",
            "MongoDB",
            "Redis",
            "RabbitMQ",
            "Docker",
        ],
        githubUrl:
            "https://github.com/Koml17jain/marketplace-microservice",
        icon: Boxes,
        accent: "purple",
    },
    {
        title: "Node Clean Architecture",
        description:
            "A Node.js REST API organized around clean architectural layers, with authentication and user-scoped task management.",
        technologies: [
            "Node.js",
            "Express",
            "MongoDB",
            "Mongoose",
            "JWT",
        ],
        githubUrl:
            "https://github.com/Koml17jain/node-clean-architecture",
        icon: Layers3,
        accent: "blue",
    },
    {
        title: "Node Docker Basic",
        description:
            "A containerized Node.js and Express application with MongoDB, Docker and Docker Compose.",
        technologies: [
            "Node.js",
            "Express",
            "MongoDB",
            "Docker",
            "Docker Compose",
        ],
        githubUrl:
            "https://github.com/Koml17jain/node-docker-basic",
        icon: Container,
        accent: "green",
    },
];

function FeaturedProjectCard({
    project,
}: {
    project: FeaturedProject;
}) {
    const Icon = project.icon;

    return (
        <article className={`featured-project-card accent-${project.accent}`}>
            <div className="project-card-top">
                <div className="project-visual">
                    <div className="project-visual-glow" />
                    <div className="project-visual-icon">
                        <Icon size={34} strokeWidth={1.5} />
                    </div>
                    <span className="project-visual-number">
                        {project.number}
                    </span>
                    <span className="project-visual-caption">
                        {project.category}
                    </span>
                </div>

                <div className="project-details">
                    <div className="project-category">
                        <span className="project-category-dot" />
                        {project.category}
                    </div>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                        {project.description}
                    </p>

                    <p className="project-contribution">
                        <span>My contribution</span>
                        {project.contribution}
                    </p>

                    <div className="project-features">
                        {project.features.map((feature) => (
                            <div key={feature} className="project-feature">
                                <ShieldCheck size={15} />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="project-card-bottom">
                <div className="project-technologies">
                    {project.technologies.map((technology) => (
                        <span key={technology} className="project-tech">
                            {technology}
                        </span>
                    ))}
                </div>

                {project.website && (
                    <a
                        className="project-visit-link"
                        href={project.website}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.linkLabel ?? "Visit Website"} — ${project.title}`}
                    >
                        {project.linkLabel ?? "Visit Website"}
                        <ArrowUpRight size={17} />
                    </a>
                )}
            </div>
        </article>
    );
}

function GithubProjectCard({
    project,
}: {
    project: GithubProject;
}) {
    const Icon = project.icon;

    return (
        <article className={`github-project-card accent-${project.accent}`}>
            <div className="github-card-header">
                <div className="github-project-icon">
                    <Icon size={22} />
                </div>

                <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="github-link"
                    aria-label={`View ${project.title} on GitHub`}
                >
                    <FaGithub size={19} />
                    <ArrowUpRight size={15} />
                </a>
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-technologies">
                {project.technologies.map((technology) => (
                    <span key={technology} className="project-tech">
                        {technology}
                    </span>
                ))}
            </div>

            <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="github-card-footer"
            >
                Explore Repository
                <ArrowUpRight size={16} />
            </a>
        </article>
    );
}

export function Projects() {
    return (
        <section
            id="projects"
            className="projects-section w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-20"
        >
            <div className="projects-container mx-auto max-w-7xl">
                <div className="projects-heading">
                    <div className="section-label">
                        <GitBranch size={15} />
                        My Work & Experience
                    </div>

                    <h2>
                        Things I've <span className="gradient-text">Built.</span>
                    </h2>

                    <p>
                        From full-stack products and business platforms to
                        distributed systems, integrations and backend
                        architecture — here's a look at the work I've been
                        involved in.
                    </p>
                </div>

                <div className="projects-group-heading">
                    <div>
                        <span className="projects-overline">01 / SELECTED WORK</span>
                        <h3>Products & Platforms</h3>
                    </div>
                    <span className="projects-count">{String(featuredProjects.length).padStart(2, "0")} Projects</span>
                </div>

                <div className="featured-projects-grid">
                    {featuredProjects.map((project) => (
                        <FeaturedProjectCard
                            key={project.number}
                            project={project}
                        />
                    ))}
                </div>

                <div className="projects-group-heading github-heading">
                    <div>
                        <span className="projects-overline">02 / ENGINEERING & OPEN SOURCE</span>
                        <h3>Backend & Architecture</h3>
                    </div>
                    <span className="projects-count">{String(githubProjects.length).padStart(2, "0")} Repositories</span>
                </div>

                <div className="github-projects-grid">
                    {githubProjects.map((project) => (
                        <GithubProjectCard
                            key={project.title}
                            project={project}
                        />
                    ))}
                </div>

                <div className="projects-cta">
                    <div>
                        <h3>Want to explore more?</h3>
                        <p>
                            Check out my GitHub profile for more code and
                            engineering experiments.
                        </p>
                    </div>

                    <a
                        href="https://github.com/Koml17jain"
                        target="_blank"
                        rel="noreferrer"
                        className="projects-github-btn"
                    >
                        <FaGithub size={18} />
                        Visit GitHub
                        <ExternalLink size={15} />
                    </a>
                </div>
            </div>
        </section>
    );
}
