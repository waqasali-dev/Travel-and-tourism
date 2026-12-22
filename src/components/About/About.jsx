import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import AboutHero from "./AboutHero"
import AboutGaurantee from "./AboutGaurantee";
import AboutGuides from "./AboutGuides";
import AboutMoments from "./AboutMoments";
import "./About.css"

const About = () => {
    return (

        <div className="about-page">
            <Header />
            <AboutHero />
            <AboutGaurantee />
            <AboutGuides />
            <AboutMoments />
            <Footer />
        </div>
    )
}

export default About;