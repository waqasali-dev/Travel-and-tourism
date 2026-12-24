import React from "react";
import HeroSection from './heroSection';
import Locations from './Locations';
import OfferedPlans from './OfferedPlans';
import Choose from "./Choose";
import Custom from "./Custom";
import Reviews from "./Reviews";
import { useEffect } from "react";

const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div>
            <HeroSection activeTab="home" />
            <Locations />
            <OfferedPlans />
            <Choose />
            <Custom />
            <Reviews />
        </div>
    )
}

export default Home;