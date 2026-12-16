import React from "react";
import "./headfoot.css";

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-inner">
                {/* Top Section */}
                <div className="footer-top-section">
                    {/* Left: Brand Column */}
                    <div className="footer-brand-column">
                        <div className="footer-brand-header">
                            <div className="footer-logo-circle">
                                <img src="logo192.png" alt="" className="companyLogo" />
                            </div>
                            <div className="footer-brand-title-wrap">
                                <h2 className="footer-brand-title">Tour &amp; Rides</h2>
                                <span className="footer-brand-tagline">
                                    KARAKORAM &amp; HINDU KUSH EXPEDITIONS
                                </span>
                            </div>
                        </div>

                        <p className="footer-brand-desc">
                            Licensed Northern Pakistan tour operator crafting safe, unhurried
                            journeys across Gilgit-Baltistan and Khyber Pakhtunkhwa with our
                            own Islamabad and Gilgit ground teams.
                        </p>

                        <div className="footer-badges-row">
                            <div className="footer-badge">
                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#5ce1b6"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    <polyline points="9 12 11 14 15 10" />
                                </svg>
                                <span>DTS Licensed Operator</span>
                            </div>
                            <div className="footer-badge">
                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#5ce1b6"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                                </svg>
                                <span>24/7 Mountain Ops Desk</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Concierge Card */}
                    <div className="footer-concierge-card">
                        <span className="concierge-tag">ROUTE CONCIERGE</span>
                        <h3 className="concierge-heading">
                            Planning a family or private departure?
                        </h3>
                        <p className="concierge-subtext">
                            Get a custom itinerary and exact PKR quote within 24 hours.
                        </p>
                        <div className="concierge-buttons">
                            <button className="btn-plan-orange">
                                Plan Custom Trip <span>&rarr;</span>
                            </button>
                            <button className="btn-contact-desk">
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                                Contact Desk
                            </button>
                        </div>
                    </div>
                </div>

                <div className="footer-divider-line" />

                {/* 4-Column Navigation Links Grid */}
                <div className="footer-links-grid">
                    {/* Column 1 */}
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-heading">EXPLORE</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About &amp; Trust</a></li>
                            <li><a href="#destinations">Destinations</a></li>
                            <li><a href="#tours">All Tours</a></li>
                            <li><a href="#planner">Custom Trip Planner</a></li>
                        </ul>
                    </div>

                    {/* Column 2 */}
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-heading">TOP VALLEYS</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#hunza">Hunza Valley</a></li>
                            <li><a href="#skardu">Skardu &amp; Deosai</a></li>
                            <li><a href="#swat">Swat &amp; Kalam</a></li>
                            <li><a href="#naran">Naran &amp; Kaghan</a></li>
                            <li><a href="#fairy-meadows">Fairy Meadows</a></li>
                        </ul>
                    </div>

                    {/* Column 3 */}
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-heading">TRAVELER SUPPORT</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#faqs">Contact &amp; FAQs</a></li>
                            <li><a href="#guides">Field Journal &amp; Guides</a></li>
                            <li><a href="#groups">Group Departures</a></li>
                            <li><a href="#corporate">Corporate &amp; Family Retreats</a></li>
                        </ul>
                    </div>

                    {/* Column 4 */}
                    <div className="footer-nav-col">
                        <h4 className="footer-nav-heading">DIRECT CONTACT</h4>
                        <div className="contact-rows">
                            <div className="contact-row-item">
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#5ce1b6"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <span>+92 300 555 0194 (WhatsApp)</span>
                            </div>
                            <div className="contact-row-item">
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#5ce1b6"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <span>hello@safarnorth.pk</span>
                            </div>
                            <div className="contact-row-item">
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#5ce1b6"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>Office 14, F-7 Markaz, Islamabad</span>
                            </div>
                        </div>

                        <div className="footer-social-pills">
                            <a href="#instagram" className="social-pill-btn">Instagram</a>
                            <a href="#facebook" className="social-pill-btn">Facebook</a>
                            <a href="#youtube" className="social-pill-btn">YouTube</a>
                        </div>
                    </div>
                </div>

                <div className="footer-divider-line" />

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="footer-copyright">
                        &copy; 2026 Tour &amp; Rides Expeditions. All rights reserved.
                    </p>
                    <div className="footer-locations">
                        <span>Islamabad</span>
                        <span className="dot-sep">&bull;</span>
                        <span>Gilgit</span>
                        <span className="dot-sep">&bull;</span>
                        <span>Skardu</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;