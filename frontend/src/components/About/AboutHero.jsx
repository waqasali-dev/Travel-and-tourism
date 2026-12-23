import React from "react";
import "./AboutHero.css";

function AboutHero() {
    const stats = [
        { number: "500+", label: "Happy Travelers Guided" },
        { number: "50+", label: "Curated Mountain Routes" },
        { number: "100%", label: "Local Ground Team" },
        { number: "Zero", label: "Hidden Charges" },
    ];

    return (
        <section className="about-hero">
            <div className="hero-top">
                <div className="hero-text">
                    <span className="hero-badge">LOCALLY OPERATED SINCE 2018</span>

                    <h1>Born in the Valleys We Guide You Through</h1>

                    <p>
                        Tour &amp; Rides is not a call-center broker. We operate our own
                        fleet of mountain-ready Prados, Grand Cabins, and Coasters out of
                        Islamabad, with permanent ground coordinators stationed in
                        Karimabad, Skardu, and Kalam.
                    </p>

                    <p className="small-text">
                        Every driver on our roster has logged over five seasons on the
                        Karakoram Highway, and every lodge is personally inspected by our
                        operations team before peak season opens.
                    </p>
                </div>

                <div className="hero-image">
                    <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToLUXpKIq_cClVtsNT6eM5FZL5YtnRngouB_TPdmTLfYuNjHpMRKPgcRg&s=10"} alt="Travelers standing next to a jeep in the mountains" />
                </div>
            </div>

            <div className="hero-stats">
                {stats.map((item) => (
                    <div className="stat" key={item.label}>
                        <h2>{item.number}</h2>
                        <p>{item.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default AboutHero;