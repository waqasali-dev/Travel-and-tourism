import React from "react";
import { Link } from "react-router-dom";
import "./DashboardTours.css";
import { tours, requestsData, isFillingFast, getBookedSeats } from "../adminData";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const DashboardTours = () => {
    const shownTours = tours.slice(0, 5);
    const shownRequests = requestsData.slice(0, 3);

    return (
        <div className="dash-tours">
            <div className="dash-tours-card">
                <div className="dash-tours-head">
                    <div>
                        <h2 className="dash-tours-title">Active Tours &amp; Seat Fill</h2>
                        <p className="dash-tours-desc">Live published departures from Active Tours</p>
                    </div>

                    <Link to="/admin/active-tours" className="dash-tours-link">
                        <span>View All</span>
                        <ArrowForwardIcon />
                    </Link>
                </div>

                <div className="dash-tours-list">
                    {shownTours.map((tour) => {
                        const fillingFast = isFillingFast(tour);
                        const booked = getBookedSeats(tour);
                        const percent = Math.round((booked / tour.maxPeople) * 100);

                        return (
                            <div key={tour.id} className="dash-tours-row">
                                <div className="dash-tours-row-top">
                                    <div className="dash-tours-name-box">
                                        <h3 className="dash-tours-name">{tour.name}</h3>

                                        <span
                                            className={`dash-tours-status ${fillingFast ? "filling" : "active"}`}
                                        >
                                            {fillingFast ? "Filling Fast" : "Active"}
                                        </span>
                                    </div>

                                    <span className="dash-tours-price">
                                        PKR {tour.price.toLocaleString("en-US")}
                                    </span>
                                </div>

                                <div className="dash-tours-row-middle">
                                    <span>
                                        Next: {tour.next} • {tour.days} Days / {tour.days - 1} Nights
                                    </span>

                                    <span className={`dash-tours-booked ${fillingFast ? "low" : ""}`}>
                                        {booked} / {tour.maxPeople} booked ({tour.spots} spots left)
                                    </span>
                                </div>

                                <div className="dash-tours-bar">
                                    <div
                                        className={`dash-tours-fill ${fillingFast ? "low" : ""}`}
                                        style={{ width: `${percent}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="dash-tours-card">
                <div className="dash-tours-head">
                    <div>
                        <h2 className="dash-tours-title">Custom Tour Requests</h2>
                        <p className="dash-tours-desc">Latest itinerary &amp; per-person quote queue</p>
                    </div>

                    <Link to="/admin/custom-requests" className="dash-tours-link">
                        <span>Manage</span>
                        <ArrowForwardIcon />
                    </Link>
                </div>

                <div className="dash-tours-requests">
                    {shownRequests.map((request) => {
                        let statusClass = "sent";

                        if (request.status === "Pending Quote") {
                            statusClass = "pending";
                        }

                        return (
                            <div key={request.rkey} className="dash-tours-request">
                                <div className="dash-tours-request-top">
                                    <span className="dash-tours-request-id">#{request.id}</span>

                                    <span className={`dash-tours-request-status ${statusClass}`}>
                                        {request.status}
                                    </span>
                                </div>

                                <p className="dash-tours-request-name">
                                    {request.name} • {request.travelers} Travelers
                                </p>

                                <p className="dash-tours-request-meta">
                                    {request.regions} • {request.dates} • {request.tierShort}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default DashboardTours;