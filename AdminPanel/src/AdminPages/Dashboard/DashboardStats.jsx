import React from "react";
import "./DashboardStats.css";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import EventSeatOutlinedIcon from "@mui/icons-material/EventSeatOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import StarIcon from "@mui/icons-material/Star";

const DashboardStats = ({ tours, requests, queries }) => {
    const fillingCount = tours.filter((tour) => tour.fillingFast).length;

    const capacity = tours.reduce((sum, tour) => sum + tour.maxPeople, 0);
    const booked = tours.reduce((sum, tour) => sum + tour.booked, 0);
    const percent = capacity > 0 ? Math.round((booked / capacity) * 100) : 0;

    const totalRating = tours.reduce((sum, tour) => sum + tour.rating, 0);
    const avgRating = tours.length > 0 ? (totalRating / tours.length).toFixed(1) : "0.0";

    const pendingCount = requests.filter((request) => request.status === "Pending Quote").length;
    const sentCount = requests.filter((request) => request.status === "Quote Sent").length;

    const openCount = queries.filter((query) => query.status === "Open").length;
    const repliedCount = queries.filter((query) => query.status === "Replied").length;

    const statsList = [
        {
            skey: 1,
            label: "Active Tours",
            value: `${tours.length} Published`,
            note: `${fillingCount} filling fast`,
            color: "green",
            icon: <Inventory2OutlinedIcon />,
            showStar: false,
        },
        {
            skey: 2,
            label: "Booked Seat Capacity",
            value: `${booked} / ${capacity}`,
            note: `${percent}% filled • ${avgRating}`,
            color: "orange",
            icon: <EventSeatOutlinedIcon />,
            showStar: true,
        },
        {
            skey: 3,
            label: "Custom Requests",
            value: `${pendingCount} Pending`,
            note: `${requests.length} total • ${sentCount} quote sent`,
            color: "green",
            icon: <DescriptionOutlinedIcon />,
            showStar: false,
        },
        {
            skey: 4,
            label: "Customer Queries",
            value: `${openCount} Open`,
            note: `${queries.length} total • ${repliedCount} replied`,
            color: "green",
            icon: <ForumOutlinedIcon />,
            showStar: false,
        },
    ];

    return (
        <div className="dash-stats">
            {statsList.map((stat) => (
                <div key={stat.skey} className="dash-stats-card">
                    <div className="dash-stats-top">
                        <p className="dash-stats-label">{stat.label}</p>
                        <span className={`dash-stats-icon ${stat.color}`}>{stat.icon}</span>
                    </div>

                    <p className={`dash-stats-value ${stat.color}`}>{stat.value}</p>

                    <p className="dash-stats-note">
                        {stat.note}
                        {stat.showStar && (
                            <>
                                <StarIcon className="dash-stats-star" />
                                <span>avg rating</span>
                            </>
                        )}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default DashboardStats;