import React from "react";
import "./tourDetails.css";


const TourDetails = () => {

    return (
        <div className="locations-container">
            <div className="locations-wrapper">
                <div className="locations-header">
                    <p className="loc-discover">Discover Top Valleys</p>
                    <div className="loc-header-flex">
                        <div>
                            <h1 className="head-l">Explore By Destination</h1>
                            <p className="loc-p">Choose a valley or a curated Rutes, seasonal windows and local stays</p>
                        </div>
                        <button className="btn-primary">Discover All</button>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default TourDetails;
