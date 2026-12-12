import React from "react";
import HeroSection from './heroSection';
import Locations from './Locations';
import OfferedPlans from './OfferedPlans';
import Choose from "./Choose";
const Page1 = () => {
    return (
        <div>
            <HeroSection />
            <Locations />
            <OfferedPlans />
            <Choose />
        </div>
    )
}

export default Page1;