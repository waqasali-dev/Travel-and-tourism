import React, { useState } from "react";
import "./ActiveToursList.css";
import { Link } from "react-router-dom";

import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const tours = [
    {
        id: 1,
        img: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=600&q=80",
        badge: "Group Tour",
        name: "Hunza & Khunjerab Pass Explorer",
        rating: 4.9,
        reviews: 128,
        route: "Islamabad → Gilgit → Karimabad → Khunjerab",
        days: 6,
        meals: "Breakfast & Dinner",
        maxPeople: 14,
        spots: 4,
        price: 68500,
        destination: "Hunza",
        style: "Group Tour",
    },
    {
        id: 2,
        img: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Shangrila_resort_skardu.jpg",
        badge: "Private Family",
        name: "Skardu, Deosai & Shigar Heritage",
        rating: 4.8,
        reviews: 94,
        route: "Islamabad → Skardu → Shigar → Deosai Plains",
        days: 7,
        meals: "Deluxe Lodges",
        maxPeople: 6,
        spots: 3,
        price: 82000,
        destination: "Skardu",
        style: "Private Family",
    },
    {
        id: 3,
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Nanga_Parbat_The_Killer_Mountain.jpg/1280px-Nanga_Parbat_The_Killer_Mountain.jpg",
        badge: "Trekking",
        name: "Fairy Meadows & Beyal Camp Trek",
        rating: 4.9,
        reviews: 74,
        route: "Islamabad → Raikot Bridge → Fairy Meadows",
        days: 5,
        meals: "4x4 Jeep Included",
        maxPeople: 12,
        spots: 2,
        price: 54000,
        destination: "Fairy Meadows",
        style: "Trekking",
    },
    {
        id: 4,
        img: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=600&q=80",
        badge: "Private Family",
        name: "Swat, Malam Jabba & Kalam Retreat",
        rating: 4.7,
        reviews: 112,
        route: "Islamabad → Mingora → Kalam",
        days: 3,
        meals: "Family Car / Cabin",
        maxPeople: 6,
        spots: 5,
        price: 36500,
        destination: "Swat",
        style: "Private Family",
    },
    {
        id: 5,
        img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/de/45/a9/naran-is-a-small-town.jpg?w=600&h=-1&s=1",
        badge: "Group Tour",
        name: "Naran, Shogran & Saif ul Malook",
        rating: 4.8,
        reviews: 89,
        route: "Islamabad → Shogran → Naran Top",
        days: 4,
        meals: "Late Jeeps Included",
        maxPeople: 12,
        spots: 6,
        price: 32000,
        destination: "Naran",
        style: "Group Tour",
    },
    {
        id: 6,
        img: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=600&q=80",
        badge: "Honeymoon",
        name: "Hunza Honeymoon Escape",
        rating: 4.9,
        reviews: 61,
        route: "Islamabad → Karimabad → Attabad Lake",
        days: 5,
        meals: "All Meals Included",
        maxPeople: 2,
        spots: 3,
        price: 95000,
        destination: "Hunza",
        style: "Honeymoon",
    },
];

const isFillingFast = (tour) => {
    return tour.spots <= 3;
};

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
                                    <Link to="/tours/tour-detail" style={{ textDecoration: "none" }}>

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