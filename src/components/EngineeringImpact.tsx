
import {
    Gauge,
    Users,
    CreditCard,
    Database,
    ArrowDownRight,
    Layers3,
} from "lucide-react";
import "./EngineeringImpact.css";

const impactItems = [
    {
        id: 1,
        value: "50%",
        label: "Faster Reporting APIs",
        description:
            "Reduced reporting execution time from 38s to 19s using MongoDB aggregation optimization and caching.",
        detail: "MongoDB $facet · Redis · In-memory cache",
        icon: Gauge,
        accent: "purple",
    },
    {
        id: 2,
        value: "1,000+",
        label: "Marketplace Customers",
        description:
            "Contributed to a holiday marketplace that reached over 1,000 customers within its first three months.",
        detail: "Travel Marketplace · Production",
        icon: Users,
        accent: "blue",
    },
    {
        id: 3,
        value: "Multi-Gateway",
        label: "Payment Architecture",
        description:
            "Built configurable payment workflows supporting multiple providers, payment methods and partial payments.",
        detail: "Payment Integration · Booking Lifecycle",
        icon: CreditCard,
        accent: "pink",
    },
    {
        id: 4,
        value: "Multi-Layer",
        label: "Caching Strategy",
        description:
            "Used Redis and in-memory caching to reduce repeated data operations and improve API responsiveness.",
        detail: "Redis · Node.js · MongoDB",
        icon: Database,
        accent: "green",
    },
];

export function EngineeringImpact() {
    return (
        <section id="impact" className="impact-section">
            <div className="impact-container">

                <div className="impact-heading">
                    <span className="impact-eyebrow">
                        ENGINEERING OUTCOMES
                    </span>

                    <h2>
                        Engineering that creates{" "}
                        <span>real impact.</span>
                    </h2>

                    <p>
                        Beyond writing code, I focus on solving performance,
                        scalability and product challenges that make a
                        measurable difference.
                    </p>
                </div>

                <div className="impact-grid">
                    {impactItems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.id}
                                className={`impact-card impact-${item.accent}`}
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <div className="impact-card-top">
                                    <div className="impact-icon">
                                        <Icon size={21} strokeWidth={1.8} />
                                    </div>

                                    <ArrowDownRight
                                        className="impact-arrow"
                                        size={20}
                                    />
                                </div>

                                <h3 className="impact-value">
                                    {item.value}
                                </h3>

                                <h4>{item.label}</h4>

                                <p>{item.description}</p>

                                <div className="impact-detail">
                                    <Layers3 size={14} />
                                    <span>{item.detail}</span>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="impact-footer">
                    <span className="impact-footer-dot" />
                    <p>
                        Focused on performance, reliable integrations
                        and production-ready engineering.
                    </p>
                </div>

            </div>
        </section>
    );
}
