import React from "react";
import "./DashboardStats.css";
import { tours, requestsData, queriesData, isFillingFast, getBookedSeats } from "../adminData";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import EventSeatOutlinedIcon from "@mui/icons-material/EventSeatOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import StarIcon from "@mui/icons-material/Star";

const DashboardStats = () => {
    const fillingCount = tours.filter(isFillingFast).length;

    const capacity = tours.reduce((sum, tour) => sum + tour.maxPeople, 0);
    const booked = tours.reduce((sum, tour) => sum + getBookedSeats(tour), 0);
    const percent = Math.round((booked / capacity) * 100);

    const totalRating = tours.reduce((sum, tour) => sum + tour.rating, 0);
    const avgRating = (totalRating / tours.length).toFixed(1);

    const pendingCount = requestsData.filter((request) => request.status === "Pending Quote").length;
    const sentCount = requestsData.filter((request) => request.status === "Quote Sent").length;

    const openCount = queriesData.filter((query) => query.status === "Open").length;
    const repliedCount = queriesData.filter((query) => query.status === "Replied").length;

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
            note: `${requestsData.length} total • ${sentCount} quote sent`,
            color: "green",
            icon: <DescriptionOutlinedIcon />,
            showStar: false,
        },
        {
            skey: 4,
            label: "Customer Queries",
            value: `${openCount} Open`,
            note: `${queriesData.length} total • ${repliedCount} replied`,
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