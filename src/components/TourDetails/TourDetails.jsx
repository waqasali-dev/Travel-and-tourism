import React from 'react';
import Header from '../Header'
import Footer from '../Footer';
import TourHero from './TourHero';
import TourBooking from './TourBooking';



const TourDetails = () => {
    return (
        <div>
            <Header />
            <TourHero />
            <TourBooking />
            <Footer />
        </div>
    );
};

export default TourDetails;