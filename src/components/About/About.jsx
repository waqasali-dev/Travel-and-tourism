import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import AboutHero from "./AboutHero"
import AboutGaurantee from "./AboutGaurantee";
import AboutGuides from "./AboutGuides";
import AboutMoments from "./AboutMoments";


const About = () => {
    return (

        <>
            <Header />
            <AboutHero />
            <AboutGaurantee />
            <AboutGuides />
            <AboutMoments />
            <Footer />
        </>
    )
}

export default About;