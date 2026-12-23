import React, { useState } from "react";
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

const TourPage = () => {
    const [activeImage, setActiveImage] = useState(0);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [travelers, setTravelers] = useState(2);

    const price = 68500;
    const total = price * travelers;
    const travelerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const images = [
        { gkey: 1, gImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRPuXO0ea3FBl89DLML4TO6n-JkNkk5PL9jdB5X-OfAilJckQCAgvKaXg&s=10", gAlt: "Karakoram Highway through Hunza Valley" },
        { gkey: 2, gImage: "https://www.gowithguide.pk/images/tours/hunza-khunjerab-snow-peaks-hunza.webp", gAlt: "Attabad Lake with boats" },
        { gkey: 3, gImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfS3iSxh4Xcic1EYVTpLNX0qvrdhNUYm0xtvf_EQm-XKznsq8cvO8q2ZPc&s=10", gAlt: "Baltit Fort above the valley" },
        { gkey: 4, gImage: "https://www.gowithguide.pk/images/tours/khunjerab-pass-barren-mountain-landscape.webp", gAlt: "Autumn terraces in Hunza" },
    ];

    const infoItems = [
        { ikey: 1, iIcon: <AccessTimeIcon />, iLabel: "Duration", iValue: "6 Days / 5 Nights", iColor: "green" },
        { ikey: 2, iIcon: <GroupsOutlinedIcon />, iLabel: "Group Size", iValue: "Max 14 Travelers", iColor: "green" },
        { ikey: 3, iIcon: <TranslateIcon />, iLabel: "Guide & Language", iValue: "English & Urdu", iColor: "green" },
        { ikey: 4, iIcon: <LocationOnOutlinedIcon />, iLabel: "Start / End", iValue: "Islamabad", iColor: "orange" },
        { ikey: 5, iIcon: <HotelOutlinedIcon />, iLabel: "Accommodation", iValue: "Deluxe Lodges", iColor: "orange" },
        { ikey: 6, iIcon: <DirectionsWalkIcon />, iLabel: "Travel Style", iValue: "Easy / Family", iColor: "orange" },
    ];

    const highlights = [
        { hkey: 1, hText: "Private boat ride across turquoise Attabad Lake" },
        { hkey: 2, hText: "Guided heritage walk through 900-year-old Altit Fort" },
        { hkey: 3, hText: "Sunset over Rakaposhi & Ladyfinger from Duikar Eagle's Nest" },
        { hkey: 4, hText: "Day excursion to Khunjerab Pass (4,693m) & Passu Cones" },
        { hkey: 5, hText: "Hussaini Suspension Bridge & Borit Lake afternoon tea" },
    ];

    const trustItems = [
        { tkey: 1, tIcon: <EventRepeatOutlinedIcon />, tText: "Free rescheduling up to 7 days prior" },
        { tkey: 2, tIcon: <SupportAgentOutlinedIcon />, tText: "24/7 Islamabad & Gilgit Mountain Ops" },
        { tkey: 3, tIcon: <VerifiedUserOutlinedIcon />, tText: "DTS Licensed Northern Pakistan Operator" },
    ];

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log({ name, email, travelers, total });
    };

    return (
        <section className="tour-page-section">
            <div className="tour-page-breadcrumb">
                <span>Home</span>
                <ChevronRightIcon />
                <span>Tours</span>
                <ChevronRightIcon />
                <span className="tour-page-breadcrumb-current">
                    Hunza &amp; Khunjerab Pass Explorer
                </span>
            </div>

            <div className="tour-page-badges">
                <span className="tour-page-badge tour-page-badge-green">
                    <VerifiedOutlinedIcon />
                    Operated by Tour &amp; Rides
                </span>
                <span className="tour-page-badge tour-page-badge-orange">
                    <StarIcon />
                    4.9 (128 reviews)
                </span>
                <span className="tour-page-badge tour-page-badge-outline">
                    6 Days • Max 14 Guests
                </span>
            </div>

            <div className="tour-page-heading">
                <h1 className="tour-page-title">Hunza &amp; Khunjerab Pass Explorer</h1>

                <div className="tour-page-heading-buttons">
                    <button type="button" className="tour-page-btn-outline">
                        <CalendarMonthIcon />
                        Dates &amp; Availability
                    </button>
                    <button type="button" className="tour-page-btn-outline">
                        <MapOutlinedIcon />
                        Full Itinerary
                    </button>
                </div>
            </div>

            <div className="tour-page-layout">
                <div className="tour-page-gallery-area">
                    <div className="tour-page-main-image">
                        <img src={images[activeImage].gImage} alt={images[activeImage].gAlt} />
                        <span className="tour-page-route">
                            <AltRouteIcon />
                            Islamabad → Naran → Chilas → Karimabad → Gulmit → Khunjerab Pass
                        </span>
                    </div>

                    <div className="tour-page-thumbs">
                        {images.map((item, index) => (
                            <button
                                type="button"
                                key={item.gkey}
                                className={`tour-page-thumb ${activeImage === index ? "tour-page-thumb-active" : ""
                                    }`}
                                onClick={() => setActiveImage(index)}
                            >
                                <img src={item.gImage} alt={item.gAlt} />
                            </button>
                        ))}
                    </div>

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
                    <form className="tour-page-booking" onSubmit={handleSubmit}>
                        <div className="tour-page-booking-top">
                            <span className="tour-page-from">FROM</span>
                            <span className="tour-page-guarantee">Best Price Guarantee</span>
                        </div>

                        <p className="tour-page-price">
                            PKR {price.toLocaleString("en-US")}
                            <span>per person</span>
                        </p>
                        <p className="tour-page-price-note">
                            30% deposit to lock dates • No hidden charges
                        </p>

                        <div className="tour-page-departure">
                            <p className="tour-page-departure-date">
                                <CalendarMonthIcon />
                                Departure: May 15, 2027
                            </p>
                            <p className="tour-page-departure-spots">
                                <EventSeatIcon />
                                4 spots remaining • 10 / 14 booked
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
                        Journey up the legendary Karakoram Highway from Islamabad to Upper
                        Hunza, balancing scenic drives with unhurried stays in Karimabad and
                        Gulmit. Built for families and small groups who want comfort without
                        missing high-mountain drama.
                    </p>

                    <div className="tour-page-highlights">
                        {highlights.map((item) => (
                            <div className="tour-page-highlight" key={item.hkey}>
                                <VerifiedIcon />
                                <span>{item.hText}</span>
                            </div>
                        ))}
                    </div>
                    <TourPlan />
                </div>
            </div>
        </section>
    );
};

export default TourPage;