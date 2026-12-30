import React, { useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
import AboutHero from "./AboutHero"
// import AboutGaurantee from "./AboutGaurantee";
import AboutLicenses from "./AboutLicenses";
import AboutTestimonials from "./AboutTestimonials";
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
            <AboutLicenses />
            <AboutTestimonials />
            <AboutGuides />
            <AboutMoments />
            <Footer />
        </div>
    )
}

export default About;