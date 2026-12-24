import React, { useState } from 'react'
import Header from '../Header';
import Footer from '../Footer';
import DestinationHero from './DestinationHero';
import TopPlaces from './TopPlaces';
import AvailableTours from './AvailableTours';
import { useEffect } from "react";



function Destinations() {
    const [activeId, setActiveId] = useState('hunza');
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Header />
            <DestinationHero activeId={activeId} onChange={setActiveId} />
            <TopPlaces regionId={activeId} />
            <AvailableTours regionId={activeId} />
            <Footer />
        </>
    )
}

export default Destinations;