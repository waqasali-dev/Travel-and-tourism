import React from "react";
import "./offeredPlans.css";
// import { Link } from "react-router-dom";


const OfferedPlans = () => {

    return (
        <div className="tour-container">
            <div className="tour-wrapper">
                <div className="tour-header">
                    <p className="tour-discover">Most Booked Departures</p>
                    <div className="tour-header-flex">
                        <div>
                            <h1 className="head-l">Top Departure Locations</h1>
                            <p className="tour-p">See where groups are heading next—and join the journey.</p>
                        </div>
                        <button className="btn-primary">Explore All Tours</button>
                    </div>
                </div>
                <div className="tours-cards">
                    <div className="tour">
                        <div className="tour-img" style={{
                            backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncDDM2DtdpIKNEzOdbHwVrRmWT8aj3W7Yxo3zk_k62U6sDr5p5VJHO6uG&s=10')",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}>
                        </div>
                        <div className="tour-det">
                            <div className="tourdet-top">
                                <h3 className="tourName">Hunza Valley</h3>
                                <p className="tourLine"> Islamabad ➞ Hunza ➞ Naran</p>
                                <p className="tourDesc"> Attabad lake boating, Altit fort heritage walk.</p>
                            </div>
                            <div className="tourdet-bottom">
                                <div>
                                    <p className="tourStarting">starting from</p>
                                    <p className="tourMoney">PKR 65,000</p>
                                </div>
                                <button className="tourBtn">View Tour</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default OfferedPlans;
