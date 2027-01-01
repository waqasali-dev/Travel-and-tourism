import React from "react";
import "./CustomRequestsHeader.css";

const CustomRequestsHeader = ({ pendingCount, filterTabs, filter, onFilterChange }) => {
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