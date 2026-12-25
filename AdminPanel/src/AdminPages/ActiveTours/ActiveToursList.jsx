import React, { useState } from "react";
import "./ActiveToursList.css";
import { Link } from "react-router-dom";
import { tours, isFillingFast } from "../adminData";

import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";


const ActiveToursList = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const fillingFastCount = tours.filter(isFillingFast).length;

    const visibleTours = tours.filter((tour) => {
        const text = search.toLowerCase();

        const matchesSearch =
            tour.name.toLowerCase().includes(text) ||
            tour.route.toLowerCase().includes(text) ||
            tour.destination.toLowerCase().includes(text);

        let matchesFilter = true;

        if (filter === "filling") {
            matchesFilter = isFillingFast(tour);
        }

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

                <button
                    type="button"
                    className={`at-list-filter ${filter === "all" ? "selected" : ""}`}
                    onClick={() => setFilter("all")}
                >
                    All ({tours.length})
                </button>

                <button
                    type="button"
                    className={`at-list-filter ${filter === "filling" ? "selected" : ""}`}
                    onClick={() => setFilter("filling")}
                >
                    Filling Fast ({fillingFastCount})
                </button>
            </div>

            <div className="at-list-card">
                {visibleTours.length === 0 && (
                    <p className="at-list-empty">No tours match your search.</p>
                )}

                {visibleTours.map((tour) => {
                    const fillingFast = isFillingFast(tour);
                    const stops = tour.route.split(" → ");

                    return (
                        <div key={tour.id} className="at-list-row">
                            <img src={tour.img} alt={tour.name} className="at-list-image" />

                            <div className="at-list-info">
                                <div className="at-list-title-row">
                                    <h3 className="at-list-title">{tour.name}</h3>

                                    <span
                                        className={`at-list-status ${fillingFast ? "filling" : "active"}`}
                                    >
                                        {fillingFast ? "Filling Fast" : "Active"}
                                    </span>
                                </div>

                                <div className="at-list-route">
                                    {stops.map((stop, index) => (
                                        <React.Fragment key={stop}>
                                            {index > 0 && <ArrowForwardIcon className="at-list-arrow" />}
                                            <span>{stop}</span>
                                        </React.Fragment>
                                    ))}
                                </div>

                                <p className="at-list-meta">
                                    {tour.days} Days / {tour.days - 1} Nights • {tour.meals} •{" "}
                                    <span className={`at-list-spots ${fillingFast ? "low" : ""}`}>
                                        {tour.spots} / {tour.maxPeople} spots left
                                    </span>
                                </p>
                            </div>

                            <div className="at-list-right">
                                <div className="at-list-price-box">
                                    <p className="at-list-price-label">Per Person</p>
                                    <p className="at-list-price">
                                        PKR {tour.price.toLocaleString("en-US")}
                                    </p>
                                </div>

                                <div className="at-list-actions">
                                    <Link to="http://localhost:3000/tours/tour-detail" style={{ textDecoration: "none" }}>

                                        <button type="button" className="at-list-btn view">
                                            View Page
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ActiveToursList;