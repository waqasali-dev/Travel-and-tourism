import React, { useState } from 'react'
import Header from '../Header';
import Footer from '../Footer';
import DestinationHero from './DestinationHero';
import TopPlaces from './TopPlaces';
import AvailableTours from './AvailableTours';


function Destinations() {
    const [activeId, setActiveId] = useState('hunza')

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