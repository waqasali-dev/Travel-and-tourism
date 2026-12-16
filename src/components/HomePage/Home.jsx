import React from "react";
import HeroSection from './heroSection';
import Locations from './Locations';
import OfferedPlans from './OfferedPlans';
import Choose from "./Choose";
import Custom from "./Custom";
import Reviews from "./Reviews";

const Home = () => {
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