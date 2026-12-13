
import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

interface NavbarProps {
    theme: "dark" | "light";
    toggleTheme: () => void;
}

export function Navbar({ theme, toggleTheme }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [hasScrolled, setHasScrolled] = useState(false);

    const lastScrollY = useRef(0);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={`navbar ${hasScrolled ? "navbar-scrolled" : ""}`}>
            <div className="navbar-container">

                {/* Logo */}
                <a href="#home" className="navbar-logo" onClick={closeMenu}>
                    Komal<span>.</span>
                </a>

                {/* Desktop Navigation */}
                <nav className="navbar-links">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenu}
                            className="navbar-link"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="navbar-actions">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        className="navbar-theme-btn"
                    >
                        {theme === "dark" ? (
                            <Sun size={17} />
                        ) : (
                            <Moon size={17} />
                        )}
                    </button>

                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="navbar-resume"
                    >
                        Resume
                        <ArrowUpRight size={15} />
                    </a>
                </div>

                {/* Mobile Actions */}
                <div className="navbar-mobile-actions">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        className="navbar-theme-btn"
                    >
                        {theme === "dark" ? (
                            <Sun size={17} />
                        ) : (
                            <Moon size={17} />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="navbar-menu-btn"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className={`navbar-mobile-menu ${isMenuOpen ? "menu-open" : ""}`}>
                <nav>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenu}
                        >
                            {link.name}
                            <ArrowUpRight size={15} />
                        </a>
                    ))}

                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                        className="mobile-resume"
                    >
                        Download Resume
                        <ArrowUpRight size={15} />
                    </a>
                </nav>
            </div>
        </header>
    );
}
