import React, { useState, useEffect } from "react";
import "./tourDetails.css";
import AccessAlarmsIcon from "@mui/icons-material/AccessAlarms";
import PeopleIcon from "@mui/icons-material/People";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import DriveEtaIcon from "@mui/icons-material/DriveEta";
import TuneIcon from "@mui/icons-material/Tune";
import StarIcon from "@mui/icons-material/Star";
import { Link } from "react-router-dom";

const TOURS_PER_PAGE = 5;

// Fixed list: each name is searched for in the tour's route_summary
const destinations = ["All", "Hunza", "Skardu", "Swat", "Naran", "Fairy Meadows"];

const durations = [
    { label: "Any Duration", value: "any" },
    { label: "1-3 Days", value: "1-3" },
    { label: "4-6 Days", value: "4-6" },
    { label: "7+ Days", value: "7+" },
];

const matchDuration = (days, value) => {
    if (value === "1-3") return days <= 3;
    if (value === "4-6") return days >= 4 && days <= 6;
    if (value === "7+") return days >= 7;
    return true;
};

const matchDestination = (route, value) => {
    if (value === "All") return true;
    return route.toLowerCase().includes(value.toLowerCase());
};

// Convert a database row into the shape the card uses
const mapTour = (row) => ({
    id: row.tour_id,
    slug: row.slug,
    img: row.hero_image_url,
    badge: row.travel_style,
    name: row.title,
    rating: Number(row.rating),
    reviews: Number(row.review_count),
    route: row.route_summary || "",
    days: Number(row.duration_days),
    nights: Number(row.duration_nights),
    meals: row.meals_included || row.accommodation_tier,
    maxPeople: row.max_spots,
    spots: row.remaining_spots,
    price: Number(row.price_per_person_pkr),
    style: row.travel_style.trim(),
});

const TourDetails = () => {
    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [destination, setDestination] = useState("All");
    const [duration, setDuration] = useState("any");
    const [style, setStyle] = useState("All");
    const [budget, setBudget] = useState(null); // null = no budget limit chosen
    const [sort, setSort] = useState("popularity");
    const [page, setPage] = useState(1);
    const [isFilterOpen, setIsFilterOpen] = useState(false); // Mobile filter toggle

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/tours");
                if (!response.ok) throw new Error(`Request failed: ${response.status}`);
                const result = await response.json();
                setTours(result.data.map(mapTour));
            } catch (err) {
                console.error(err);
                setError("Could not load tours. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        setPage(1);
    }, [destination, duration, style, budget, sort]);

    // Trip styles come from the database
    const styles = ["All", ...new Set(tours.map((t) => t.style))];

    // Budget slider stretches so that no tour is hidden by default
    const prices = tours.map((t) => t.price);
    const minBudget = Math.floor(Math.min(25000, ...prices) / 1000) * 1000;
    const maxBudget = Math.ceil(Math.max(150000, ...prices) / 1000) * 1000;
    const selectedBudget = budget ?? maxBudget;

    const resetAll = () => {
        setDestination("All");
        setDuration("any");
        setStyle("All");
        setBudget(null);
    };

    const filtered = tours
        .filter(
            (t) =>
                matchDestination(t.route, destination) &&
                (style === "All" || t.style === style) &&
                matchDuration(t.days, duration) &&
                t.price <= selectedBudget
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

    const spotsText = (spots) => {
        if (spots === null) return "No upcoming departures";
        if (spots === 0) return "Sold out";
        return `${spots} spots left`;
    };

    return (
        <section className="td-page">
            <div className="td-header">
                <div className="td-header-text">
                    <span className="td-eyebrow">2027 SEASON DEPARTURES</span>
                    <h1 className="td-title">Explore All Tours</h1>
                    <p className="td-sub">
                        Showing {showingFrom}-{showingTo} of {filtered.length} curated departures
                    </p>
                </div>

                <div className="td-controls-bar">
                    <button className={`td-mobile-filter-btn ${isFilterOpen ? "active" : ""}`} onClick={() => setIsFilterOpen(!isFilterOpen)} aria-expanded={isFilterOpen}>
                        <TuneIcon fontSize="small" />
                        <span>Filters</span>
                    </button>

                    <div className="td-sort-group">
                        <span className="td-sort-label">Sort By:</span>
                        <div className="td-select-wrapper">
                            <select className="td-sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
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
                            <button className="td-reset" onClick={resetAll}>Reset All</button>
                            <button className="td-close-filter-btn" onClick={() => setIsFilterOpen(false)} aria-label="Close Filters">✕</button>
                        </div>
                    </div>

                    <div className="td-filter-group">
                        <h3>Destination</h3>
                        {destinations.map((d) => (
                            <label className="td-option" key={d}>
                                <input type="radio" name="destination" checked={destination === d} onChange={() => setDestination(d)} />
                                {d}
                            </label>
                        ))}
                    </div>

                    <div className="td-filter-group">
                        <h3>Duration</h3>
                        {durations.map((d) => (
                            <label className="td-option" key={d.value}>
                                <input type="radio" name="duration" checked={duration === d.value} onChange={() => setDuration(d.value)} />
                                {d.label}
                            </label>
                        ))}
                    </div>

                    <div className="td-filter-group">
                        <h3>Trip Style</h3>
                        {styles.map((s) => (
                            <label className="td-option" key={s}>
                                <input type="radio" name="style" checked={style === s} onChange={() => setStyle(s)} />
                                {s}
                            </label>
                        ))}
                    </div>

                    <div className="td-filter-group">
                        <h3>
                            Max Budget{" "}
                            <span className="td-budget">PKR {selectedBudget.toLocaleString()}</span>
                        </h3>
                        <input type="range" min={minBudget} max={maxBudget} step="1000" value={selectedBudget} onChange={(e) => setBudget(Number(e.target.value))} className="td-range" />
                        <div className="td-range-labels">
                            <span>PKR {minBudget / 1000}k</span>
                            <span>PKR {maxBudget / 1000}k</span>
                        </div>
                    </div>

                    <button className="td-apply-mobile-btn" onClick={() => setIsFilterOpen(false)}>
                        Apply Filters ({filtered.length} found)
                    </button>
                </aside>

                <div className="td-list">
                    {loading && <p className="td-empty">Loading tours...</p>}
                    {error && <p className="td-empty">{error}</p>}

                    {!loading && !error && filtered.length === 0 && (
                        <p className="td-empty">
                            No tours match your filters. Try resetting them.
                        </p>
                    )}

                    {visibleTours.map((tour) => (
                        <article className="td-card" key={tour.id}>
                            <div className="td-card-img" style={{ backgroundImage: `url("${tour.img}")` }}>
                                <span className="td-card-badge">{tour.badge}</span>
                            </div>

                            <div className="td-card-body">
                                <div className="td-card-top">
                                    <h3 className="td-card-name">{tour.name}</h3>
                                    <span className="td-rating">
                                        <StarIcon fontSize="small" className="starIcon" /> {tour.rating} ({tour.reviews})
                                    </span>
                                </div>

                                <p className="td-route">{tour.route}</p>

                                <div className="td-meta">
                                    <span>
                                        <AccessAlarmsIcon fontSize="small" />
                                        {tour.days} Days / {tour.nights} Nights
                                    </span>
                                    {tour.maxPeople !== null && (
                                        <span>
                                            <PeopleIcon fontSize="small" />
                                            Max {tour.maxPeople} Travelers
                                        </span>
                                    )}
                                    <span>
                                        <RestaurantIcon fontSize="small" />
                                        {tour.meals}
                                    </span>
                                </div>

                                <p className="td-spots">
                                    <DriveEtaIcon fontSize="small" />
                                    {spotsText(tour.spots)}
                                </p>

                                <div className="td-card-bottom">
                                    <div>
                                        <p className="td-price-label">Starting from</p>
                                        <p className="td-price">
                                            PKR {tour.price.toLocaleString()}
                                            <span> / person</span>
                                        </p>
                                    </div>
                                    <Link to={`/tours/tour-detail?tour=${encodeURIComponent(tour.slug)}`}
                                        style={{ textDecoration: "none" }}>
                                        <button className="td-btn">View Itinerary</button>
                                    </Link>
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
                                <button className="td-page-btn" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>‹ Prev</button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                                    <button key={p} className={`td-page-btn td-page-num ${p === currentPage ? "active" : ""}`} onClick={() => goToPage(p)}>{p}</button>
                                ))}

                                <button className="td-page-btn" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Next ›</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TourDetails;