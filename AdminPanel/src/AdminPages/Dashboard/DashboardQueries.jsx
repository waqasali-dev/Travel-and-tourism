import React from "react";
import { Link } from "react-router-dom";
import "./DashboardQueries.css";
import { queriesData, requestsData } from "../adminData";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";

const categoryNames = ["General Inquiry", "Quote Request", "Feedback", "Other"];

const DashboardQueries = () => {
    const shownQueries = queriesData.slice(0, 4);

    const categoryRows = categoryNames.map((name) => {
        const count = queriesData.filter((query) => query.category === name).length;

        return { ckey: name, name, count };
    });

    const pendingCount = requestsData.filter((request) => request.status === "Pending Quote").length;
    const sentCount = requestsData.filter((request) => request.status === "Quote Sent").length;

    return (
        <div className="dash-queries">
            <div className="dash-queries-card">
                <div className="dash-queries-head">
                    <div>
                        <h2 className="dash-queries-title">Customer Queries Inbox</h2>
                        <p className="dash-queries-desc">
                            Recent inquiries, group quotes, and trip feedback
                        </p>
                    </div>

                    <Link to="/admin/customer-queries" className="dash-queries-link">
                        <span>Open Inbox</span>
                        <ArrowForwardIcon />
                    </Link>
                </div>

                <div className="dash-queries-grid">
                    {shownQueries.map((query) => (
                        <div key={query.qkey} className="dash-queries-item">
                            <div className="dash-queries-item-top">
                                <span className="dash-queries-id">#{query.id}</span>

                                <span
                                    className={`dash-queries-status ${query.status === "Open" ? "open" : "replied"}`}
                                >
                                    {query.status}
                                </span>
                            </div>

                            <p className="dash-queries-name">{query.name}</p>

                            <p className="dash-queries-preview">{query.preview}</p>

                            <div className="dash-queries-item-bottom">
                                <span className={`dash-queries-category ${query.color}`}>
                                    {query.category}
                                </span>

                                <span className="dash-queries-time">{query.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="dash-queries-card">
                <div>
                    <h2 className="dash-queries-title">Queue Breakdown</h2>
                    <p className="dash-queries-desc">By category &amp; response status</p>
                </div>

                <div className="dash-queries-group">
                    <p className="dash-queries-label">Customer Queries ({queriesData.length})</p>

                    {categoryRows.map((row) => (
                        <div key={row.ckey} className="dash-queries-line">
                            <span>{row.name}</span>
                            <span className="dash-queries-number">{row.count}</span>
                        </div>
                    ))}
                </div>

                <div className="dash-queries-group top-border">
                    <p className="dash-queries-label">Custom Requests ({requestsData.length})</p>

                    <div className="dash-queries-line">
                        <span>Pending Quote</span>
                        <span className="dash-queries-count orange">{pendingCount}</span>
                    </div>

                    <div className="dash-queries-line">
                        <span>Quote Sent</span>
                        <span className="dash-queries-count green">{sentCount}</span>
                    </div>
                </div>

                <Link to="/admin/booking-lookup" className="dash-queries-button">
                    <ConfirmationNumberOutlinedIcon />
                    <span>Verify Customer Booking ID</span>
                </Link>
            </div>
        </div>
    );
};

export default DashboardQueries;