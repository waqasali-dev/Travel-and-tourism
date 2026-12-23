import React from 'react';
import Header from '../Header'
import Footer from '../Footer';
// import TourHero from './TourHero';
// import TourBooking from './TourBooking';
// import TourOverview from './TourOverview';
// import TourItinerary from './TourItinerary';
import TourPage from './TourPage';



const TourDetails = () => {
    return (
        <div>
            <Header />
            {/* <TourHero />
            <TourBooking />
            <TourOverview />
            <TourItinerary /> */}
            <TourPage />
            <Footer />
        </div>
    );
};

export default TourDetails;