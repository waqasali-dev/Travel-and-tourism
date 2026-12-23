import React from "react";
import "./locations.css";

const Locations = () => {
    const locations = [
        {
            lkey: 1,
            locUrl:
                "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
            locName: "Hunza",
            locPlaces: "Attabad, Altit & Passu",
            tag: "Popular",
        },
        {
            lkey: 2,
            locUrl:
                "https://upload.wikimedia.org/wikipedia/commons/9/9f/Shangrila_resort_skardu.jpg",
            locName: "Skardu",
            locPlaces: "Deosai & Kachura Lakes",
            tag: "Highland",
        },
        {
            lkey: 3,
            locUrl:
                "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80",
            locName: "Swat",
            locPlaces: "Malam Jabba & Kalam",
            tag: "Alpine",
        },
        {
            lkey: 4,
            locUrl:
                "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/de/45/a9/naran-is-a-small-town.jpg?w=600&h=-1&s=1",
            locName: "Naran",
            locPlaces: "Kaghan Valley & Saif-ul-Malook",
            tag: "Valley",
        },
        {
            lkey: 5,
            locUrl:
                "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Nanga_Parbat_The_Killer_Mountain.jpg/3840px-Nanga_Parbat_The_Killer_Mountain.jpg",
            locName: "Nanga Parbat",
            locPlaces: "Fairy Meadows & Beyal Base",
            tag: "Expedition",
        },
    ];

    return (
        <section className="locations-section">
            <div className="locations-wrapper">
                {/* Section Header */}
                <div className="locations-header">
                    <div className="locations-header-left">
                        <span className="loc-subtitle">DISCOVER TOP VALLEYS</span>
                        <h2 className="loc-main-title">Explore By Destination</h2>
                        <p className="loc-description">
                            Choose a valley for curated routes, seasonal windows, and vetted local stays.
                        </p>
                    </div>
                    <div className="locations-header-right">
                        <button className="btn-discover-all">
                            <span>Discover All</span>
                            <span className="btn-arrow">&rarr;</span>
                        </button>
                    </div>
                </div>

                {/* 5-Column Responsive Cards Grid */}
                <div className="locations-grid">
                    {locations.map((loc) => (
                        <div className="location-card" key={loc.lkey}>
                            <div
                                className="location-card-bg"
                                style={{ backgroundImage: `url(${loc.locUrl})` }}
                            />
                            <div className="location-card-overlay" />

                            <div className="location-card-content">
                                <span className="location-pill-tag">{loc.tag}</span>
                                <div className="location-text-group">
                                    <h3 className="location-name">{loc.locName}</h3>
                                    <p className="location-places">{loc.locPlaces}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Locations;