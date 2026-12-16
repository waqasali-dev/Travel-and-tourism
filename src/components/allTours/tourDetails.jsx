import React, { useState, useEffect } from "react";
import "./tourDetails.css";
import AccessAlarmsIcon from "@mui/icons-material/AccessAlarms";
import PeopleIcon from "@mui/icons-material/People";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import DriveEtaIcon from "@mui/icons-material/DriveEta";
import TuneIcon from '@mui/icons-material/Tune';

const TOURS_PER_PAGE = 5;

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

const destinations = ["All", "Hunza", "Skardu", "Swat", "Naran", "Fairy Meadows"];
const durations = [
    { label: "Any Duration", value: "any" },
    { label: "1-3 Days", value: "1-3" },
    { label: "4-6 Days", value: "4-6" },
    { label: "7+ Days", value: "7+" },
];
const styles = ["All", "Group Tour", "Private Family", "Honeymoon", "Trekking"];

const matchDuration = (days, value) => {
    if (value === "1-3") return days <= 3;
    if (value === "4-6") return days >= 4 && days <= 6;
    if (value === "7+") return days >= 7;
    return true;
};

const TourDetails = () => {
    const [destination, setDestination] = useState("All");
    const [duration, setDuration] = useState("any");
    const [style, setStyle] = useState("All");
    const [budget, setBudget] = useState(150000);
    const [sort, setSort] = useState("popularity");
    const [page, setPage] = useState(1);
    const [isFilterOpen, setIsFilterOpen] = useState(false); // Mobile filter toggle

    useEffect(() => {
        setPage(1);
    }, [destination, duration, style, budget, sort]);

    const resetAll = () => {
        setDestination("All");
        setDuration("any");
        setStyle("All");
        setBudget(150000);
    };

    const filtered = tours
        .filter(
            (t) =>
                (destination === "All" || t.destination === destination) &&
                (style === "All" || t.style === style) &&
                matchDuration(t.days, duration) &&
                t.price <= budget
        )
        .sort((a, b) => {
            if (sort === "price") return a.price - b.price;
            if (sort === "duration") return a.days - b.days;
            return b.reviews - a.reviews;
        });

    const totalPages = Math.max(1, Math.ceil(filtered.length / TOURS_PER_PAGE));
    const currentPage = Math.min(page, totalPages);
    const startIndex = (currentPage - 1) * TOURS_PER_PAGE;
    const visibleTours = filtered.slice(startIndex, startIndex + TOURS_PER_PAGE);

    const showingFrom = filtered.length === 0 ? 0 : startIndex + 1;
    const showingTo = startIndex + visibleTours.length;

    const goToPage = (p) => {
        if (p < 1 || p > totalPages) return;
        setPage(p);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section className="td-page">
            <div className="td-header">
                <div className="td-header-text">
                    <span className="td-eyebrow">2027 SEASON DEPARTURES</span>
                    <h1 className="td-title">Explore All Tours</h1>
                    <p className="td-sub">
                        Showing {showingFrom}–{showingTo} of {filtered.length} curated departures
                    </p>
                </div>

                <div className="td-controls-bar">
                    <button
                        className={`td-mobile-filter-btn ${isFilterOpen ? "active" : ""}`}
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        aria-expanded={isFilterOpen}
                    >
                        <TuneIcon fontSize="small" />
                        <span>Filters</span>
                    </button>

                    <div className="td-sort-group">
                        <span className="td-sort-label">Sort By:</span>
                        <div className="td-select-wrapper">
                            <select
                                className="td-sort-select"
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                <option value="popularity">Popularity</option>
                                <option value="price">Price</option>
                                <option value="duration">Duration</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="td-layout">
                <aside className={`td-filter ${isFilterOpen ? "open" : ""}`}>
                    <div className="td-filter-head">
                        <h2>Filter Tours</h2>
                        <div className="td-filter-head-actions">
                            <button className="td-reset" onClick={resetAll}>
                                Reset All
                            </button>
                            <button
                                className="td-close-filter-btn"
                                onClick={() => setIsFilterOpen(false)}
                                aria-label="Close Filters"
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    <div className="td-filter-group">
                        <h3>Destination</h3>
                        {destinations.map((d) => (
                            <label className="td-option" key={d}>
                                <input
                                    type="radio"
                                    name="destination"
                                    checked={destination === d}
                                    onChange={() => setDestination(d)}
                                />
                                {d}
                            </label>
                        ))}
                    </div>

                    <div className="td-filter-group">
                        <h3>Duration</h3>
                        {durations.map((d) => (
                            <label className="td-option" key={d.value}>
                                <input
                                    type="radio"
                                    name="duration"
                                    checked={duration === d.value}
                                    onChange={() => setDuration(d.value)}
                                />
                                {d.label}
                            </label>
                        ))}
                    </div>

                    <div className="td-filter-group">
                        <h3>Trip Style</h3>
                        {styles.map((s) => (
                            <label className="td-option" key={s}>
                                <input
                                    type="radio"
                                    name="style"
                                    checked={style === s}
                                    onChange={() => setStyle(s)}
                                />
                                {s}
                            </label>
                        ))}
                    </div>

                    <div className="td-filter-group">
                        <h3>
                            Max Budget{" "}
                            <span className="td-budget">PKR {budget.toLocaleString()}</span>
                        </h3>
                        <input
                            type="range"
                            min="25000"
                            max="150000"
                            step="1000"
                            value={budget}
                            onChange={(e) => setBudget(Number(e.target.value))}
                            className="td-range"
                        />
                        <div className="td-range-labels">
                            <span>PKR 25k</span>
                            <span>PKR 150k</span>
                        </div>
                    </div>

                    <button
                        className="td-apply-mobile-btn"
                        onClick={() => setIsFilterOpen(false)}
                    >
                        Apply Filters ({filtered.length} found)
                    </button>
                </aside>

                <div className="td-list">
                    {filtered.length === 0 && (
                        <p className="td-empty">
                            No tours match your filters. Try resetting them.
                        </p>
                    )}

                    {visibleTours.map((tour) => (
                        <article className="td-card" key={tour.id}>
                            <div
                                className="td-card-img"
                                style={{ backgroundImage: `url(${tour.img})` }}
                            >
                                <span className="td-card-badge">{tour.badge}</span>
                            </div>

                            <div className="td-card-body">
                                <div className="td-card-top">
                                    <h3 className="td-card-name">{tour.name}</h3>
                                    <span className="td-rating">
                                        {tour.rating} ({tour.reviews})
                                    </span>
                                </div>

                                <p className="td-route">{tour.route}</p>

                                <div className="td-meta">
                                    <span>
                                        <AccessAlarmsIcon fontSize="small" />
                                        {tour.days} Days / {tour.days - 1} Nights
                                    </span>
                                    <span>
                                        <PeopleIcon fontSize="small" />
                                        Max {tour.maxPeople} Travelers
                                    </span>
                                    <span>
                                        <RestaurantIcon fontSize="small" />
                                        {tour.meals}
                                    </span>
                                </div>

                                <p className="td-spots">
                                    <DriveEtaIcon fontSize="small" />
                                    {tour.spots} spots left
                                </p>

                                <div className="td-card-bottom">
                                    <div>
                                        <p className="td-price-label">Starting from</p>
                                        <p className="td-price">
                                            PKR {tour.price.toLocaleString()}
                                            <span> / person</span>
                                        </p>
                                    </div>
                                    <button className="td-btn">View Itinerary</button>
                                </div>
                            </div>
                        </article>
                    ))}

                    {filtered.length > 0 && (
                        <div className="td-pagination">
                            <span className="td-page-info">
                                Page {currentPage} of {totalPages} · Showing {showingFrom}–
                                {showingTo} of {filtered.length} tours
                            </span>

                            <div className="td-page-controls">
                                <button
                                    className="td-page-btn"
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                >
                                    ‹ Prev
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                                    <button
                                        key={p}
                                        className={`td-page-btn td-page-num ${p === currentPage ? "active" : ""
                                            }`}
                                        onClick={() => goToPage(p)}
                                    >
                                        {p}
                                    </button>
                                ))}

                                <button
                                    className="td-page-btn"
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                >
                                    Next ›
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TourDetails;