import React from "react";
import "./headfoot.css";

const Footer = () => {
    return (
        <footer className="footer-container">
            {/* we need four sections, first is for brand */}
            <div className="footerItem">
                <h3 className="headerLogo">Tours & Tides</h3>
                <p>Licensed Northern Pakistan tour operator crafting safe, unhurried journeys across Gilgit-Baltistan and Khyber Pakhtunkhwa.</p>
            </div>
            {/* second section is for explore */}
            <div className="foote-explore">
                <h3>Explore</h3>
                <p>All tours</p>
                <p>Destinations</p>
                <p>Custom trip</p>

            </div>
            {/* third for top destinations */}
            <div className="top-destinations">
                <h3>Top destinations</h3>
                <p>Hunza Valley</p>
                <p>Skardu</p>
                <p>K2 Base Camp</p>
                <p>Nanga Parbat Base Camp</p>
                <p>Deosai National Park</p>

            </div>
            {/* fourth for contact */}
            <div className="contact">
                <h3>Contact</h3>
                <p>Email: tourntides@tours.com</p>
                <p>Phone: +92 300 1234567</p>
                <div className="contact-pages">
                    <p>Facebook</p>
                    <p>Instagram</p>
                    <p>Twitter</p>
                    <p>Youtube</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;