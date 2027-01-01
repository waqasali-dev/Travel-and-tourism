import React from "react";
import "./CustomerQueriesSkeleton.css";

const CustomerQueriesSkeleton = () => {
    return (
        <div className="cq-skeleton">
            <p className="cq-skeleton-message">Click a query to open it.</p>

            <div className="cq-skeleton-card">
                <div className="cq-skeleton-block title"></div>
                <div className="cq-skeleton-block short"></div>
                <div className="cq-skeleton-block box"></div>
            </div>

            <div className="cq-skeleton-card">
                <div className="cq-skeleton-block short"></div>
                <div className="cq-skeleton-block box"></div>
            </div>
        </div>
    );
};

export default CustomerQueriesSkeleton;