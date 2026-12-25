import React from "react";
import "./CustomRequestsHeader.css";

import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const CustomRequestsHeader = ({ pendingCount, canSend, filterTabs, filter, onFilterChange }) => {
    return (
        <div className="cr-header">
            <div className="cr-header-top">
                <div>
                    <div className="cr-header-title-row">
                        <h1 className="cr-header-title">Custom Tour Requests</h1>

                        <span className="cr-header-badge">
                            {pendingCount} Pending {pendingCount === 1 ? "Quote" : "Quotes"}
                        </span>
                    </div>

                    <p className="cr-header-desc">
                        Review traveler briefs and submit a complete day-by-day itinerary with
                        per-person pricing.
                    </p>
                </div>

                <button
                    type="submit"
                    form="cr-quote-form"
                    className="cr-header-button"
                    disabled={!canSend}
                >
                    {canSend ? <SendIcon /> : <CheckCircleIcon />}

                    <span>{canSend ? "Send Complete Itinerary & Quote" : "Quote Already Sent"}</span>
                </button>
            </div>

            <div className="cr-header-tabs">
                {filterTabs.map((tab) => (
                    <button
                        key={tab.fkey}
                        type="button"
                        className={`cr-header-tab ${filter === tab.name ? "selected" : ""}`}
                        onClick={() => onFilterChange(tab.name)}
                    >
                        {tab.name} ({tab.count})
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CustomRequestsHeader;