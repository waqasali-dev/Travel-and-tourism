import React, { useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import AboutHero from "./AboutHero"
import AboutGaurantee from "./AboutGaurantee";
import AboutGuides from "./AboutGuides";
import AboutMoments from "./AboutMoments";
import "./About.css"


//let's make the page scroll to top when oppened


const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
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