import React, { useState } from "react";
import "./headfoot.css"; // keeps brand variables + .companyLogo
import "./footer.css";

const exploreLinks = [
    { label: "Home", href: "#home" },
    { label: "About & Trust", href: "#about" },
    { label: "Destinations", href: "#destinations" },
    { label: "All Tours", href: "#tours" },
    { label: "Custom Trip Planner", href: "#planner" },
];

const valleyLinks = [
    { label: "Hunza Valley", href: "#hunza" },
    { label: "Skardu & Deosai", href: "#skardu" },
    { label: "Swat & Kalam", href: "#swat" },
    { label: "Naran & Kaghan", href: "#naran" },
    { label: "Fairy Meadows", href: "#fairy-meadows" },
];

const supportLinks = [
    { label: "Contact & FAQs", href: "#faqs" },
    { label: "Field Journal & Guides", href: "#guides" },
    { label: "Group Departures", href: "#groups" },
    { label: "Corporate & Family Retreats", href: "#corporate" },
];

const policyLinks = [
    { label: "Terms of use", href: "#terms" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Cookie Policy", href: "#cookies" },
];

const iconProps = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
};

const Footer = () => {
    const [form, setForm] = useState({ name: "", email: "" });
    const [sent, setSent] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: connect to your newsletter API here
        setSent(true);
        setForm({ name: "", email: "" });
    };

    return (
        <footer className="ft">
            <div className="ft-inner">
                {/* ================= NEWSLETTER CARD ================= */}
                <section className="ft-newsletter">
                    <div className="ft-news-text">
                        <h2 className="ft-news-title">Newsletter</h2>
                        <p className="ft-news-sub">
                            Sign up to get route updates, seasonal road conditions &amp;
                            fresh expedition ideas.
                        </p>
                    </div>

                    <form className="ft-news-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            className="ft-input"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="ft-input"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                        <button type="submit" className="ft-signup-btn">
                            <svg {...iconProps}>
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            Signup
                        </button>
                        <p className="ft-news-note">
                            {sent
                                ? "Thanks! You're on the list."
                                : "*Your email is safe with us, we don't spam."}
                        </p>
                    </form>
                </section>

                {/* ================= MAIN FOOTER ================= */}
                <div className="ft-main">
                    {/* Brand */}
                    <div className="ft-brand">
                        <div className="ft-brand-head">
                            <div className="ft-logo-circle">
                                <img src="/logo192.png" alt="" className="companyLogo" />
                            </div>
                            <div>
                                <h3 className="ft-brand-title">Tour &amp; Rides</h3>
                                <span className="ft-brand-tag">
                                    Karakoram &amp; Hindu Kush Expeditions
                                </span>
                            </div>
                        </div>

                        <p className="ft-brand-desc">
                            Licensed Northern Pakistan tour operator crafting safe, unhurried
                            journeys across Gilgit-Baltistan and Khyber Pakhtunkhwa with our
                            own Islamabad and Gilgit ground teams.
                        </p>

                        <ul className="ft-contact-list">
                            <li>
                                <svg {...iconProps}>
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <span>+92 300 555 0194 (WhatsApp)</span>
                            </li>
                            <li>
                                <svg {...iconProps}>
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <span>hello@safarnorth.pk</span>
                            </li>
                            <li>
                                <svg {...iconProps}>
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>Office 14, F-7 Markaz, Islamabad</span>
                            </li>
                        </ul>
                    </div>

                    {/* Explore */}
                    <div className="ft-col">
                        <h4 className="ft-col-title">Explore</h4>
                        <ul className="ft-links">
                            {exploreLinks.map((l) => (
                                <li key={l.href}>
                                    <a href={l.href}>{l.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Top Valleys */}
                    <div className="ft-col">
                        <h4 className="ft-col-title">Top Valleys</h4>
                        <ul className="ft-links">
                            {valleyLinks.map((l) => (
                                <li key={l.href}>
                                    <a href={l.href}>{l.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Get in touch */}
                    <div className="ft-col">
                        <h4 className="ft-col-title">Get in touch</h4>
                        <ul className="ft-links">
                            {supportLinks.map((l) => (
                                <li key={l.href}>
                                    <a href={l.href}>{l.label}</a>
                                </li>
                            ))}
                        </ul>

                        <div className="ft-socials">
                            <a href="#instagram" aria-label="Instagram" className="ft-social">
                                <svg {...iconProps}>
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                            <a href="#youtube" aria-label="YouTube" className="ft-social">
                                <svg {...iconProps}>
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                                </svg>
                            </a>
                            <a href="#facebook" aria-label="Facebook" className="ft-social">
                                <svg {...iconProps}>
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* ================= BOTTOM BAR ================= */}
                <div className="ft-bottom">
                    <p className="ft-copy">
                        &copy; 2026 Tour &amp; Rides Expeditions. All rights reserved.
                    </p>
                    <ul className="ft-policy">
                        {policyLinks.map((l) => (
                            <li key={l.href}>
                                <a href={l.href}>{l.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;