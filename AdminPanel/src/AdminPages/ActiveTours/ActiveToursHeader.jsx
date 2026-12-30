import React from "react";
import "./ActiveToursHeader.css";

const ActiveToursHeader = ({ count }) => {
    return (
        <div className="at-header">
            <div className="at-header-top">
                <h1 className="at-header-title">Active Tours Inventory</h1>
                <span className="at-header-badge">{count} Published</span>
            </div>

            <p className="at-header-desc">
                Monitor live departures, remaining seat capacity, pricing, and publication status.
            </p>
        </div>
    );
};

export default ActiveToursHeader;