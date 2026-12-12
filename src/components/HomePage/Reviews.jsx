import React from "react";
import "./Reviews.css";
// import { Link } from "react-router-dom";
import StarIcon from '@mui/icons-material/Star';


const Reviews = () => {


    return (
        <div className="rev-container">
            <div className="rev-wrapper">
                <div className="rev-header">
                    <p className="rev-discover">Varified Guest Stories</p>
                    <div className="rev-header-flex">
                        <div>
                            <h1 className="head-r">Real Journeys, Real People</h1>
                            <p className="rev-p">Stories from families, solo travelers, and teams who traveled north with us.</p>
                        </div>
                    </div>
                </div>
                <div className="rev-cards">
                    <div className="rev-card">
                        <div className="rev-stars">
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                        </div>
                        <p className="rev-text">
                            “Traveling with elderly parents made us nervous about mountain roads, but our Prado driver Karim paced every stop thoughtfully and knew the cleanest roadside stops.”
                        </p>
                        <div>
                            <p className="rev-name">
                                Zainab Noor
                            </p>
                        </div>

                    </div>
                    <div className="rev-card">
                        <div className="rev-stars">
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                        </div>
                        <p className="rev-text">
                            “Zero hidden charges. Everything listed in the itinerary—from Raikot jeeps to hot water at Fairy Meadows cabins—was ready when we arrived.”
                        </p>
                        <div>
                            <p className="rev-name">
                                Hamza Farooq
                            </p>
                        </div>

                    </div>
                    <div className="rev-card">
                        <div className="rev-stars">
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                            <StarIcon />
                        </div>
                        <p className="rev-text">
                            “When Babusar Top closed for snow, their ops team rerouted our group via KKH in under an hour without losing a single night in Skardu.”
                        </p>
                        <div>
                            <p className="rev-name">
                                Dr. Sana & Bilal Raza
                            </p>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
}

export default Reviews;
