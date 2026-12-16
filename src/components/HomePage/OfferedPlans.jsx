import React from "react";
import { Link } from "react-router-dom";
import "./offeredPlans.css";

const tours = [
    {
        id: 1,
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncDDM2DtdpIKNEzOdbHwVrRmWT8aj3W7Yxo3zk_k62U6sDr5p5VJHO6uG&s=10",
        tourName: "Hunza Valley",
        tourLine: "Islamabad → Hunza → Naran",
        tourDesc: "Attabad lake boating, Altit fort heritage walk.",
        cost: "65,000",
    },
    {
        id: 2,
        url: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Shangrila_resort_skardu.jpg",
        tourName: "Skardu, Deosai & Shigar Heritage",
        tourLine: "Islamabad → Skardu → Deosai Plains",
        tourDesc:
            "Cold desert dunes, Sheosar Lake on the Deosai plateau, and boutique stays near Shigar Fort.",
        cost: "82,000",
    },
    {
        id: 3,
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb9_IupNADyP-Z9P2ZYWn59LuczT1-iKUjGw-8u28yjYlESwduusFkb_E&s=10",
        tourName: "Fairy Meadows & Nanga Parbat",
        tourLine: "Islamabad → Raikot → Fairy Meadows",
        tourDesc:
            "Thrilling 4x4 jeep track from Raikot Bridge, pine-forest trek, and sunrise views of the Killer Mountain.",
        cost: "75,000",
    },
];

const OfferedPlans = () => {
    return (
        <section className="tours-section">
            <div className="tours-wrapper">
                {/* Section Header */}
                <div className="tours-header">
                    <div className="tours-header-left">
                        <span className="tours-subtitle">MOST BOOKED DEPARTURES</span>
                        <h2 className="tours-title">Featured &amp; Trending Tours</h2>
                        <p className="tours-description">
                            Explore the most popular destinations loved by our travelers.
                        </p>
                    </div>

                    <Link to="/tour-details" className="tours-btn-all">
                        <span>Explore All Tours</span>
                        <span className="tours-btn-arrow">&rarr;</span>
                    </Link>
                </div>

                {/* Cards Grid */}
                <div className="tours-grid">
                    {tours.map((tour) => (
                        <article className="tour-card" key={tour.id}>
                            <div className="tour-card-media">
                                <img
                                    src={tour.url}
                                    alt={tour.tourName}
                                    className="tour-card-img"
                                    loading="lazy"
                                />
                            </div>

                            <div className="tour-card-body">
                                <span className="tour-card-route">{tour.tourLine}</span>
                                <h3 className="tour-card-name">{tour.tourName}</h3>
                                <p className="tour-card-desc">{tour.tourDesc}</p>
                            </div>

                            <div className="tour-card-footer">
                                <div className="tour-card-price">
                                    <span className="tour-card-from">Starting from</span>
                                    <span className="tour-card-cost">PKR {tour.cost}</span>
                                </div>
                                <Link to="/tour-details" className="tour-card-btn">
                                    View Tour
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OfferedPlans;