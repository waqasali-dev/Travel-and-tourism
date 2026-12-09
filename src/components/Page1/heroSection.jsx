import React from "react";
import "./heroSection.css";

function HeroSection({ props }) {

    return (
        <div className="hero-container">
            <div className="hero-info">
                <h1 className="hero-title">Experience the World’s Wonders</h1>
                <p className="hero-subtitle">Book unforgettable journeys to the most breathtaking destinations on Earth. Adventure awaits.</p>
                <div className="hero-btn">
                    <button onClick={() => props.scrollIntoView("Planned")} className="explore-btn btn">Explore Tours</button>
                    <button onClick={() => props.scrollIntoView("Locations")} className="custom-btn btn">Customize Tour</button>
                </div>
            </div>
            <div className="hero-image" >
                <img src="https://greenpaktourism.com/_next/image?url=%2Fimages%2Flicensed%2Fgallery%2Fskardu-city%2F01-skardu-240620-04.jpg&w=1920&q=75" alt="" />
            </div>
        </div>
    )
}

export default HeroSection;