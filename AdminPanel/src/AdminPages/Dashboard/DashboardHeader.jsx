import React from "react";
import { Link } from "react-router-dom";
import "./DashboardHeader.css";

import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

const DashboardHeader = () => {
    return (
        <div className="dash-header">
            <div>
                <div className="dash-header-top">
                    <h1 className="dash-header-title">Operations Dashboard</h1>
                    <span className="dash-header-badge">Live Overview</span>
                </div>

                <p className="dash-header-desc">
                    Consolidated snapshot of active departures, custom tour requests, and
                    customer queries.
                </p>
            </div>

            <div className="dash-header-buttons">
                <Link to="/admin/customer-queries" className="dash-header-button outline">
                    <ForumOutlinedIcon />
                    <span>Open Query Inbox</span>
                </Link>

                <Link to="/admin/custom-requests" className="dash-header-button filled">
                    <DescriptionOutlinedIcon />
                    <span>Review Custom Requests</span>
                </Link>
            </div>
        </div>
    );
};

export default DashboardHeader;