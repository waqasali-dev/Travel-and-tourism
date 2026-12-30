import React from "react";
import "./AboutLicenses.css";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import AirportShuttleOutlinedIcon from "@mui/icons-material/AirportShuttleOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";

const licenses = [
    {
        lkey: 1,
        icon: <WorkspacePremiumOutlinedIcon fontSize="small" />,
        status: "Active",
        color: "green",
        title: "DTS Licensed Tour Operator",
        text: "Authorized by the Department of Tourist Services, Islamabad for domestic & inbound group expeditions.",
        number: "License #ISB-4821",
        extra: "Exp. Dec 2027",
    },
    {
        lkey: 2,
        icon: <VerifiedOutlinedIcon fontSize="small" />,
        status: "Verified",
        color: "orange",
        title: "PTDC & GB Tourism Member",
        text: "Accredited member of the Gilgit-Baltistan & KP Operations Guild for high-altitude route permits.",
        number: "Guild #GB-2094",
        extra: "GB & KP Zones",
    },
    {
        lkey: 3,
        icon: <AirportShuttleOutlinedIcon fontSize="small" />,
        status: "Insured",
        color: "green",
        title: "Mountain Fleet & Passenger Cover",
        text: "Commercial 4x4 Prado & Coaster fleet registered with pre-departure mechanical logs and passenger cover.",
        number: "Fleet #TR-904-PK",
        extra: "All Vehicles",
    },
];

const standards = [
    { skey: 1, label: "Pre-Trip Mechanical Audit", color: "green" },
    { skey: 2, label: "Verified Lodge Heating & Safety", color: "green" },
    { skey: 3, label: "24/7 Islamabad & Gilgit Ops Desk", color: "orange" },
];

const AboutLicenses = () => {
    return (
        <section className="about-licenses">
            <div className="about-licenses-top">
                <div>
                    <p className="about-licenses-label">OFFICIAL CREDENTIALS</p>
                    <h2 className="about-licenses-title">Licenses &amp; Registrations</h2>
                    <p className="about-licenses-subtitle">
                        Registered, bonded, and audited under Pakistan's official tourism
                        bodies for domestic and international group operations.
                    </p>
                </div>

                <div className="about-licenses-badge">
                    <ShieldOutlinedIcon fontSize="small" />
                    <span>Audited Operator • 2026-2027</span>
                </div>
            </div>

            <div className="about-licenses-grid">
                {licenses.map((item) => (
                    <div
                        className={`about-licenses-card about-licenses-${item.color}`}
                        key={item.lkey}
                    >
                        <div className="about-licenses-card-top">
                            <div className="about-licenses-icon">{item.icon}</div>
                            <span className="about-licenses-status">{item.status}</span>
                        </div>

                        <h3 className="about-licenses-card-title">{item.title}</h3>
                        <p className="about-licenses-card-text">{item.text}</p>

                        <div className="about-licenses-card-bottom">
                            <code>{item.number}</code>
                            <span>{item.extra}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="about-licenses-standards">
                <div className="about-licenses-standards-title">
                    <FactCheckOutlinedIcon fontSize="small" />
                    <span>Compliance Standards</span>
                </div>

                <div className="about-licenses-tags">
                    {standards.map((item) => (
                        <span
                            className={`about-licenses-tag about-licenses-tag-${item.color}`}
                            key={item.skey}
                        >
                            {item.label}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutLicenses;