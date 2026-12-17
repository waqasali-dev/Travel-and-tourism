import React from "react";
import "./CustomHero.css";
import EditNoteIcon from "@mui/icons-material/EditNote";
import ScheduleSendIcon from "@mui/icons-material/ScheduleSend";
import VerifiedIcon from "@mui/icons-material/Verified";

const CustomHero = () => {
    const steps = [
        {
            number: "STEP 1", title: "Share Your Plan", icon: <EditNoteIcon className="step-mui-icon" />, theme: "green",
        },
        {
            number: "STEP 2", title: "Get Custom Itinerary in 24h", icon: <ScheduleSendIcon className="step-mui-icon" />, theme: "green",
        },
        {
            number: "STEP 3", title: "Confirm & Travel", icon: <VerifiedIcon className="step-mui-icon" />, theme: "orange",
        },
    ];

    return (
        <section className="custom-hero">
            <div className="custom-hero-inner">
                <div className="custom-header-content">
                    <span className="step-subtitle-badge">TAILOR-MADE EXPEDITIONS</span>
                    <h1 className="custom-hero-title">
                        Design Your Private Northern Trip
                    </h1>
                    <p className="custom-hero-description">
                        For families, honeymooners, and corporate teams who want their own
                        dates, pace, and handpicked stays.
                    </p>
                </div>

                <div className="custom-hero-steps">
                    {steps.map((step, index) => (
                        <div className="custom-hero-card" key={index}>
                            <div className={`custom-hero-step-icon ${step.theme}`}>
                                {step.icon}
                            </div>
                            <div className="custom-hero-step-content">
                                <span className="step-number">{step.number}</span>
                                <h3 className="step-title">{step.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CustomHero;