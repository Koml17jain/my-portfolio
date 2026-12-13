
import { useState } from "react";
import {
    ArrowUpRight,
    Mail,
    MapPin,
    Send,
    MessageCircle,
    Phone,
} from "lucide-react";
import "./Contact.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const subject = encodeURIComponent(form.subject);
        const body = encodeURIComponent(
            `Hi Komal,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}`
        );

        window.location.href = `mailto:koml17jain@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <section id="contact" className="contact-section px-6 py-16 sm:px-10 lg:px-20">
            <div className="contact-container">
                <div className="contact-heading">
                    <span className="section-label">GET IN TOUCH</span>
                    <h2>
                        Let's build something
                        <span className="gradient-text"> meaningful.</span>
                    </h2>
                    <p>
                        Have an interesting project, an opportunity, or just
                        want to connect? I'd love to hear from you.
                    </p>
                </div>

                <div className="contact-layout">
                    <div className="contact-info">
                        <div className="contact-info-heading">
                            <span className="contact-icon">
                                <MessageCircle size={22} />
                            </span>
                            <h3>Let's talk</h3>
                        </div>

                        <p className="contact-info-description">
                            I'm always open to discussing new opportunities,
                            interesting ideas and ways to create impactful products.
                        </p>

                        <a href="mailto:koml17jain@gmail.com" className="contact-method">
                            <span className="contact-method-icon">
                                <Mail size={19} />
                            </span>
                            <span>
                                <small>Email me</small>
                                <strong>koml17jain@gmail.com</strong>
                            </span>
                            <ArrowUpRight size={18} />
                        </a>

                        <a href="tel:+917426905407" className="contact-method">
                            <span className="contact-method-icon">
                                <Phone size={19} />
                            </span>
                            <span>
                                <small>Call me</small>
                                <strong>+91 74269 05407</strong>
                            </span>
                            <ArrowUpRight size={18} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/komljain17/"
                            target="_blank"
                            rel="noreferrer"
                            className="contact-method"
                        >
                            <span className="contact-method-icon">
                                <FaLinkedin size={19} />
                            </span>
                            <span>
                                <small>Connect on LinkedIn</small>
                                <strong>LinkedIn Profile</strong>
                            </span>
                            <ArrowUpRight size={18} />
                        </a>

                        <a
                            href="https://github.com/Koml17jain"
                            target="_blank"
                            rel="noreferrer"
                            className="contact-method"
                        >
                            <span className="contact-method-icon">
                                <FaGithub size={19} />
                            </span>
                            <span>
                                <small>Explore my work</small>
                                <strong>GitHub Profile</strong>
                            </span>
                            <ArrowUpRight size={18} />
                        </a>

                        <div className="contact-location">
                            <MapPin size={17} />
                            <span>India · Open to opportunities</span>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-form-heading">
                            <h3>Send me a message</h3>
                            <p>I'd love to hear from you.</p>
                        </div>

                        <div className="contact-form-row">
                            <div className="contact-field">
                                <label htmlFor="contact-name">Your Name</label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-email">Your Email</label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-subject">Subject</label>
                            <input
                                id="contact-subject"
                                name="subject"
                                type="text"
                                placeholder="What's this about?"
                                value={form.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={5}
                                placeholder="Tell me a little about your idea..."
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit">
                            Send Message
                            <Send size={16} />
                        </button>

                        <p className="contact-form-note">
                            This form opens your default email application.
                        </p>
                    </form>
                </div>

                <div className="contact-footer">
                    <span>Designed & built with care.</span>
                    <span>© {new Date().getFullYear()} Komal. All rights reserved.</span>
                </div>
            </div>
        </section>
    );
}
