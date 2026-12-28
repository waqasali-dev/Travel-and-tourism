import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./headfoot.css";
import AuthModal from "./AuthModal";

const navLinks = [
    { id: "home", label: "Home", path: "/" },
    { id: "about", label: "About", path: "/about" },
    { id: "destinations", label: "Destinations", path: "/destinations" },
    { id: "tours", label: "Tours", path: "/tours" },
    { id: "contact", label: "Contact", path: "/contact" }
];

const getStoredUser = () => {
    try {
        return JSON.parse(sessionStorage.getItem("user"));
    } catch {
        return null;
    }
};

const getInitials = (name) =>
    name
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

const UserIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="7" r="5" />
        <path d="M2 22c0-5 4.5-8 10-8s10 3 10 8z" />
    </svg>
);

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    // let's get the user name from sessionStorage, if it exists, and trim it to remove any leading or trailing whitespace
    const userName = getStoredUser()?.name?.trim();

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const renderAuthButton = (extraClass = "") =>
        userName ? (
            <Link
                to="/profile"
                className={`header-auth-btn logged-in ${extraClass}`}
                onClick={closeMobileMenu}
                aria-label={`My account: ${userName}`}
            >
                <span className="header-avatar">{getInitials(userName)}</span>
                <span className="header-auth-text">{userName}</span>
            </Link>
        ) : (
            <button
                type="button"
                className={`header-auth-btn ${extraClass}`}
                onClick={() => {
                    closeMobileMenu();
                    setIsAuthOpen(true);
                }}
                aria-label="Log In"
            >
                <UserIcon />
                <span className="header-auth-text">Log In</span>
            </button>
        );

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
                        {navLinks.map((item) => (
                            <li key={item.id}>
                                <Link
                                    to={item.path}
                                    className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-right-actions">
                    {renderAuthButton()}

                    <Link to="/custom-trips" className="header-plan-btn" onClick={closeMobileMenu}>
                        Plan My Trip
                    </Link>

                    <button type="button" className={`mobile-menu-toggle ${isMobileMenuOpen ? "open" : ""}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Navigation Menu"
                        aria-expanded={isMobileMenuOpen}
                    >
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                    </button>
                </div>
            </div>

            <div className={`mobile-nav-drawer ${isMobileMenuOpen ? "active" : ""}`}>
                <ul className="mobile-nav-list">
                    {navLinks.map((item) => (
                        <li key={item.id}>
                            <Link to={item.path} className={`mobile-nav-link ${location.pathname === item.path ? "active" : ""}`}
                                onClick={closeMobileMenu}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mobile-drawer-cta">
                    {renderAuthButton("full-width")}
                    <Link to="/custom-trips" className="header-plan-btn full-width" onClick={closeMobileMenu}>
                        Plan My Trip
                    </Link>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="mobile-backdrop" onClick={closeMobileMenu} />
            )}
            {isAuthOpen && <AuthModal onClose={() => setIsAuthOpen(false)} />}
        </header>
    );
};

export default Header;