import React, { useState } from "react";
import "./ActiveToursList.css";
// import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Filling fast = marked so in the database, or 30% of seats (or fewer) are left
const isFillingFast = (tour) =>
    tour.is_active &&
    tour.spots_left > 0 &&
    (tour.departure_status === "filling_fast" || tour.spots_left <= tour.max_spots * 0.3);

const ActiveToursList = ({ tours }) => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const fillingFastCount = tours.filter(isFillingFast).length;

    const visibleTours = tours.filter((tour) => {
        const allText = `${tour.title} ${tour.route_summary} ${tour.destination_valley}`.toLowerCase();
        const matchesSearch = allText.includes(search.toLowerCase());
        const matchesFilter = filter === "all" || isFillingFast(tour);

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="at-list">
            <div className="at-list-toolbar">
                <div className="at-list-search">
                    <SearchIcon className="at-list-search-icon" />
                    <input
                        type="text"
                        className="at-list-search-input"
                        placeholder="Search tour title or destination..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <button type="button" className={`at-list-filter ${filter === "all" ? "selected" : ""}`} onClick={() => setFilter("all")}>
                    All ({tours.length})
                </button>

                <button type="button" className={`at-list-filter ${filter === "filling" ? "selected" : ""}`} onClick={() => setFilter("filling")}>
                    Filling Fast ({fillingFastCount})
                </button>
            </div>

            <div className="at-list-card">
                {visibleTours.length === 0 && <p className="at-list-empty">No tours to show.</p>}

                {visibleTours.map((tour) => {
                    const fillingFast = isFillingFast(tour);
                    const stops = tour.route_summary.split(" → ");

                    let statusText = "Active";
                    let statusClass = "active";
                    if (fillingFast) {
                        statusText = "Filling Fast";
                        statusClass = "filling";
                    }
                    if (!tour.is_active) {
                        statusText = "Inactive";
                        statusClass = "filling";
                    }

                    let spotsText = `${tour.spots_left} / ${tour.max_spots} spots left`;
                    if (tour.max_spots === null) spotsText = "No upcoming departures";

                    return (
                        <div key={tour.id} className="at-list-row">
                            <img src={tour.hero_image_url} alt={tour.title} className="at-list-image" />

                            <div className="at-list-info">
                                <div className="at-list-title-row">
                                    <h3 className="at-list-title">{tour.title}</h3>
                                    <span className={`at-list-status ${statusClass}`}>{statusText}</span>
                                </div>

                                <div className="at-list-route">
                                    {stops.map((stop, index) => (
                                        <React.Fragment key={index}>
                                            {index > 0 && <ArrowForwardIcon className="at-list-arrow" />}
                                            <span>{stop}</span>
                                        </React.Fragment>
                                    ))}
                                </div>

                                <p className="at-list-meta">
                                    {tour.duration_days} Days / {tour.duration_nights} Nights •{" "}
                                    {tour.meals_included || tour.accommodation_tier} •{" "}
                                    <span className={`at-list-spots ${fillingFast ? "low" : ""}`}>{spotsText}</span>
                                </p>
                            </div>

                            <div className="at-list-right">
                                <div className="at-list-price-box">
                                    <p className="at-list-price-label">Per Person</p>
                                    <p className="at-list-price">PKR {tour.price_per_person_pkr.toLocaleString("en-US")}</p>
                                </div>
                                {/* 
                                <div className="at-list-actions">
                                    <Link to="/tours/tour-detail" state={{ slug: tour.slug }} style={{ textDecoration: "none" }}>
                                        <button type="button" className="at-list-btn view">View Page</button>
                                    </Link>
                                </div> */}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ActiveToursList;