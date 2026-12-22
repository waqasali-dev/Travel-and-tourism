import React, { useState } from "react";
import "./TourBooking.css";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const TourBooking = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [travelers, setTravelers] = useState(2);

    const price = 68500;
    const total = price * travelers;
    const travelerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const infoItems = [
        {
            ikey: 1,
            iIcon: <AccessTimeIcon />,
            iLabel: "Duration",
            iValue: "6 Days / 5 Nights",
            iColor: "green",
        },
        {
            ikey: 2,
            iIcon: <DirectionsBusIcon />,
            iLabel: "Start / End",
            iValue: "Islamabad",
            iColor: "green",
        },
        {
            ikey: 3,
            iIcon: <HotelIcon />,
            iLabel: "Stay",
            iValue: "Deluxe Lodges",
            iColor: "green",
        },
        {
            ikey: 4,
            iIcon: <DirectionsWalkIcon />,
            iLabel: "Difficulty",
            iValue: "Easy / Family",
            iColor: "orange",
        },
    ];

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log({ name, email, travelers, total });
    };

    return (
        <section className="tour-booking-section">
            <div className="tour-booking-info-bar">
                {infoItems.map((item) => (
                    <div className="tour-booking-info-item" key={item.ikey}>
                        <span className={`tour-booking-info-icon tour-booking-info-icon-${item.iColor}`} >
                            {item.iIcon}
                        </span>
                        <div>
                            <p className={`tour-booking-info-label tour-booking-info-label-${item.iColor}`} >
                                {item.iLabel}
                            </p>
                            <p className="tour-booking-info-value">{item.iValue}</p>
                        </div>
                    </div>
                ))}
            </div>

            <form className="tour-booking-card" onSubmit={handleSubmit}>
                <div className="tour-booking-top">
                    <div className="tour-booking-price-box">
                        <span className="tour-booking-price-label">STARTING FROM</span>
                        <span className="tour-booking-price">
                            PKR {price.toLocaleString("en-US")}
                        </span>
                        <span className="tour-booking-price-note">
                            per person • 30% deposit to lock dates
                        </span>
                    </div>

                    <div className="tour-booking-pills">
                        <span className="tour-booking-pill tour-booking-pill-green">
                            <CalendarMonthIcon />
                            Departure: May 15, 2027
                        </span>
                        <span className="tour-booking-pill tour-booking-pill-orange">
                            <EventSeatIcon />
                            4 spots remaining • 10 / 14 booked
                        </span>
                    </div>
                </div>

                <div className="tour-booking-fields">
                    <div className="tour-booking-field">
                        <label htmlFor="tour-booking-name">Traveler Name</label>
                        <input
                            id="tour-booking-name"
                            type="text"
                            placeholder="e.g., Ayesha Khan"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                        />
                    </div>

                    <div className="tour-booking-field">
                        <label htmlFor="tour-booking-email">Email Address</label>
                        <input
                            id="tour-booking-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="tour-booking-field">
                        <label htmlFor="tour-booking-travelers">Number of Travelers</label>
                        <div className="tour-booking-select-box">
                            <select
                                id="tour-booking-travelers"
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
                </div>

                <div className="tour-booking-bottom">
                    <span className="tour-booking-total">
                        Estimated Total:
                        <strong>PKR {total.toLocaleString("en-US")}</strong>
                    </span>

                    <div className="tour-booking-buttons">
                        <button type="submit" className="tour-booking-btn-primary">
                            Request Booking
                        </button>
                        <button type="button" className="tour-booking-btn-secondary">
                            <WhatsAppIcon />
                            Chat on WhatsApp
                        </button>
                    </div>
                </div>
            </form>
        </section>
    );
};

export default TourBooking;