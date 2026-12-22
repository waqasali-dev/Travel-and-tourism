import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./headfoot.css";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { id: "home", label: "Home", path: "/" },
        { id: "about", label: "About", path: "/about" },
        { id: "destinations", label: "Destinations", path: "/destinations" },
        { id: "tours", label: "Tours", path: "/tours" },
        { id: "trips", label: "Custom Trips", path: "/custom-trips" },
        { id: "contact", label: "Contact", path: "/contact" }
    ];

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link to="/" className="header-logo-wrap" onClick={closeMobileMenu}>
                    <div className="header-logo-circle">
                        <img src="/logo192.png" alt="" className="companyLogo" />

                    </div>
                    <div className="header-logo-text">
                        <span className="logo-title">Tours &amp; Rides</span>
                        <span className="logo-sub">EXPEDITIONS</span>
                    </div>
                </Link>

                <nav className="desktop-nav" aria-label="Main Navigation">
                    <ul className="nav-links-list">
                        {navLinks.map((item) => {
                            const isActive = location.pathname === item.path;

                            return (
                                <li key={item.id}>
                                    <Link
                                        to={item.path}
                                        className={`nav-link ${isActive ? "active" : ""}`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="header-right-actions">
                    <Link to="/custom-trips" className="header-plan-btn-link">
                        <button className="header-plan-btn">
                            <span>Plan My Trip</span>
                            <span className="btn-arrow">&rarr;</span>
                        </button>
                    </Link>

                    <button
                        className={`mobile-menu-toggle ${isMobileMenuOpen ? "open" : ""}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Navigation Menu"
                    >
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            <div className={`mobile-nav-drawer ${isMobileMenuOpen ? "active" : ""}`}>
                <ul className="mobile-nav-list">
                    {navLinks.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <li key={item.id}>
                                <Link
                                    to={item.path}
                                    className={`mobile-nav-link ${isActive ? "active" : ""}`}
                                    onClick={closeMobileMenu}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <div className="mobile-drawer-cta">
                    <Link to="/custom-trips" style={{ textDecoration: "none" }} onClick={closeMobileMenu}>
                        <button className="header-plan-btn full-width">
                            <span>Plan My Trip</span>
                            <span className="btn-arrow">&rarr;</span>
                        </button>
                    </Link>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="mobile-backdrop" onClick={closeMobileMenu} />
            )}
        </header>
    );
};

export default Header;