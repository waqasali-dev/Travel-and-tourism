import React, { useEffect, useMemo, useState } from "react";
import "./TourPage.css";
import TourPlan from "./TourPlan";

import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import StarIcon from "@mui/icons-material/Star";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import AltRouteIcon from "@mui/icons-material/AltRoute";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import TranslateIcon from "@mui/icons-material/Translate";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EventRepeatOutlinedIcon from "@mui/icons-material/EventRepeatOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import VerifiedIcon from '@mui/icons-material/Verified';

const asList = (value) => (Array.isArray(value) ? value : []);

const asText = (item) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
        return item.text || item.title || item.name || item.description || "";
    }
    return "";
};

const formatDepartureDate = (value) => {
    if (!value) return "To be announced";
    const date = new Date(String(value).slice(0, 10) + "T00:00:00");
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
};

const TourPage = ({ tour }) => {
    const [activeImage, setActiveImage] = useState(0);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [travelers, setTravelers] = useState(2);

    const price = Number(tour.price_per_person_pkr) || 0;
    const total = price * travelers;
    const depositPercent = Number(tour.deposit_percent) || 30;
    const travelerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const images = useMemo(() => {
        const raw = [
            { url: tour.hero_image_url, alt: tour.title },
            ...asList(tour.gallery_images_json),
        ];
        const seen = new Set();
        const result = [];
        for (const item of raw) {
            const gImage = typeof item === "string" ? item : item?.url || item?.image || "";
            const gAlt = typeof item === "string"
                ? tour.title
                : item?.alt || tour.title || "";
            if (gImage && !seen.has(gImage)) {
                seen.add(gImage);
                result.push({ gImage, gAlt });
            }
        }
        return result;
    }, [tour.hero_image_url, tour.gallery_images_json, tour.title]);

    useEffect(() => {
        setActiveImage(0);
    }, [tour.slug]);

    const safeActiveImage = images.length > 0 ? Math.min(activeImage, images.length - 1) : 0;

    const infoItems = [
        { ikey: 1, iIcon: <AccessTimeIcon />, iLabel: "Duration", iValue: `${tour.duration_days} Days / ${tour.duration_nights} Nights`, iColor: "green" },
        { ikey: 2, iIcon: <GroupsOutlinedIcon />, iLabel: "Group Size", iValue: tour.max_spots ? `Max ${tour.max_spots} Travelers` : "Flexible", iColor: "green" },
        { ikey: 3, iIcon: <TranslateIcon />, iLabel: "Guide & Language", iValue: tour.guide_languages || "English & Urdu", iColor: "green" },
        { ikey: 4, iIcon: <LocationOnOutlinedIcon />, iLabel: "Start / End", iValue: tour.start_end_city || "Islamabad", iColor: "orange" },
        { ikey: 5, iIcon: <HotelOutlinedIcon />, iLabel: "Accommodation", iValue: tour.accommodation_tier || "Deluxe Lodges", iColor: "orange" },
        { ikey: 6, iIcon: <DirectionsWalkIcon />, iLabel: "Travel Style", iValue: tour.travel_style || "Easy / Family", iColor: "orange" },
    ];

    const highlights = asList(tour.highlights_json)
        .map(asText)
        .filter(Boolean)
        .map((hText, index) => ({ hkey: index + 1, hText }));

    const trustItems = [
        { tkey: 1, tIcon: <EventRepeatOutlinedIcon />, tText: "Free rescheduling up to 7 days prior" },
        { tkey: 2, tIcon: <SupportAgentOutlinedIcon />, tText: "24/7 Islamabad & Gilgit Mountain Ops" },
        { tkey: 3, tIcon: <VerifiedUserOutlinedIcon />, tText: "DTS Licensed Northern Pakistan Operator" },
    ];

    const spotsText = () => {
        if (tour.remaining_spots === null || tour.remaining_spots === undefined) {
            return "No upcoming departures";
        }
        if (Number(tour.remaining_spots) === 0) return "Sold out";
        return `${tour.remaining_spots} spots remaining • ${tour.booked_seats ?? 0} / ${tour.max_spots ?? 0} booked`;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log({ slug: tour.slug, name, email, travelers, total });
    };

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="tour-page-section">
            <div className="tour-page-breadcrumb">
                <span>Home</span>
                <ChevronRightIcon />
                <span>Tours</span>
                <ChevronRightIcon />
                <span className="tour-page-breadcrumb-current">
                    {tour.title}
                </span>
            </div>

            <div className="tour-page-badges">
                <span className="tour-page-badge tour-page-badge-green">
                    <VerifiedOutlinedIcon />
                    Operated by Tour &amp; Rides
                </span>
                <span className="tour-page-badge tour-page-badge-orange">
                    <StarIcon />
                    {Number(tour.rating || 0).toFixed(1)} ({tour.review_count ?? 0} reviews)
                </span>
                <span className="tour-page-badge tour-page-badge-outline">
                    {tour.duration_days} Days • {tour.max_spots ? `Max ${tour.max_spots} Guests` : tour.destination_valley}
                </span>
            </div>

            <div className="tour-page-heading">
                <h1 className="tour-page-title">{tour.title}</h1>

                <div className="tour-page-heading-buttons">
                    <button type="button" className="tour-page-btn-outline" onClick={() => scrollTo("tour-page-booking")}>
                        <CalendarMonthIcon />
                        Dates &amp; Availability
                    </button>
                    <button type="button" className="tour-page-btn-outline" onClick={() => scrollTo("tour-plan-itinerary")}>
                        <MapOutlinedIcon />
                        Full Itinerary
                    </button>
                </div>
            </div>

            <div className="tour-page-layout">
                <div className="tour-page-gallery-area">
                    {images.length > 0 && (
                        <>
                            <div className="tour-page-main-image">
                                <img src={images[safeActiveImage].gImage} alt={images[safeActiveImage].gAlt} />
                                <span className="tour-page-route">
                                    <AltRouteIcon />
                                    {tour.route_summary}
                                </span>
                            </div>

                            <div className="tour-page-thumbs">
                                {images.map((item, index) => (
                                    <button
                                        type="button"
                                        key={item.gImage}
                                        className={`tour-page-thumb ${safeActiveImage === index ? "tour-page-thumb-active" : ""}`}
                                        onClick={() => setActiveImage(index)}
                                    >
                                        <img src={item.gImage} alt={item.gAlt} />
                                    </button>
                                ))}
                            </div>
                        </>
                    )}

                    <div className="tour-page-info">
                        {infoItems.map((item) => (
                            <div className="tour-page-info-item" key={item.ikey}>
                                <span
                                    className={`tour-page-info-icon tour-page-info-icon-${item.iColor}`}
                                >
                                    {item.iIcon}
                                </span>
                                <div>
                                    <p className="tour-page-info-label">{item.iLabel}</p>
                                    <p className="tour-page-info-value">{item.iValue}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <aside className="tour-page-sidebar">
                    <form id="tour-page-booking" className="tour-page-booking" onSubmit={handleSubmit}>
                        <div className="tour-page-booking-top">
                            <span className="tour-page-from">FROM</span>
                            <span className="tour-page-guarantee">Best Price Guarantee</span>
                        </div>

                        <p className="tour-page-price">
                            PKR {price.toLocaleString("en-US")}
                            <span>per person</span>
                        </p>
                        <p className="tour-page-price-note">
                            {depositPercent}% deposit to lock dates • No hidden charges
                        </p>

                        <div className="tour-page-departure">
                            <p className="tour-page-departure-date">
                                <CalendarMonthIcon />
                                Departure: {formatDepartureDate(tour.departure_date)}
                            </p>
                            <p className="tour-page-departure-spots">
                                <EventSeatIcon />
                                {spotsText()}
                            </p>
                        </div>

                        <div className="tour-page-field">
                            <label htmlFor="tour-page-name">Traveler Name</label>
                            <input
                                id="tour-page-name"
                                type="text"
                                placeholder="e.g., Ayesha Khan"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                required
                            />
                        </div>

                        <div className="tour-page-field">
                            <label htmlFor="tour-page-email">Email Address</label>
                            <input
                                id="tour-page-email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                        </div>

                        <div className="tour-page-field">
                            <label htmlFor="tour-page-travelers">Number of Travelers</label>
                            <div className="tour-page-select-box">
                                <select
                                    id="tour-page-travelers"
                                    value={travelers}
                                    onChange={(event) => setTravelers(Number(event.target.value))}
                                >
                                    {travelerOptions.map((num) => (
                                        <option key={num} value={num}>
                                            {num} {num === 1 ? "Traveler" : "Travelers"}
                                        </option>
                                    ))}
                                </select>
                                <KeyboardArrowDownIcon />
                            </div>
                        </div>

                        <div className="tour-page-total">
                            <span>Estimated Total</span>
                            <strong>PKR {total.toLocaleString("en-US")}</strong>
                        </div>

                        <button type="submit" className="tour-page-btn-primary">
                            Request Booking
                        </button>
                        <button type="button" className="tour-page-btn-whatsapp">
                            <WhatsAppIcon />
                            Ask a Question on WhatsApp
                        </button>

                        <ul className="tour-page-trust">
                            {trustItems.map((item) => (
                                <li key={item.tkey}>
                                    {item.tIcon}
                                    <span>{item.tText}</span>
                                </li>
                            ))}
                        </ul>
                    </form>
                </aside>

                <div className="tour-page-content">
                    <h2 className="tour-page-overview-title">Overview &amp; Highlights</h2>
                    <p className="tour-page-overview-text">
                        {tour.overview_text}
                    </p>

                    <div className="tour-page-highlights">
                        {highlights.map((item) => (
                            <div className="tour-page-highlight" key={item.hkey}>
                                <VerifiedIcon />
                                <span>{item.hText}</span>
                            </div>
                        ))}
                    </div>
                    <TourPlan
                        key={tour.slug}
                        itinerary={tour.itinerary}
                        included={tour.included_json}
                        excluded={tour.excluded_json}
                    />
                </div>
            </div>
        </section>
    );
};

export default TourPage;