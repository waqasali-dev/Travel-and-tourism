import React from "react";
import "./CustomRequestsSkeleton.css";

const CustomRequestsSkeleton = () => {
    return (
        <div className="cr-skeleton">
            <p className="cr-skeleton-message">Click a request to open it.</p>

            <div className="cr-skeleton-card">
                <div className="cr-skeleton-block title"></div>
                <div className="cr-skeleton-block short"></div>
                <div className="cr-skeleton-block"></div>
                <div className="cr-skeleton-block"></div>
            </div>

            <div className="cr-skeleton-card">
                <div className="cr-skeleton-block title"></div>
                <div className="cr-skeleton-block box"></div>
                <div className="cr-skeleton-block box"></div>
            </div>
        </div>
    );
};

export default CustomRequestsSkeleton;