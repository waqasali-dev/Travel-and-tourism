import React from "react";
import "./ActiveToursStats.css";

import StarIcon from "@mui/icons-material/Star";

const statsList = [
    {
        skey: 1,
        label: "Active Tours",
        value: "5",
        note: "1 draft in review",
        color: "green",
        showStar: false,
    },
    {
        skey: 2,
        label: "Upcoming Departures",
        value: "14",
        note: "May – Aug 2027",
        color: "green",
        showStar: false,
    },
    {
        skey: 3,
        label: "Booked Seats",
        value: "48 / 74",
        note: "65% capacity filled",
        color: "orange",
        showStar: false,
    },
    {
        skey: 4,
        label: "Avg Guest Rating",
        value: "4.9",
        note: "Across 340+ reviews",
        color: "green",
        showStar: true,
    },
];

const ActiveToursStats = () => {
    return (
        <div className="at-stats">
            {statsList.map((stat) => (
                <div key={stat.skey} className="at-stats-card">
                    <p className="at-stats-label">{stat.label}</p>

                    <p className={`at-stats-value ${stat.color}`}>
                        {stat.value}
                        {stat.showStar && <StarIcon className="at-stats-star" />}
                    </p>

                    <p className="at-stats-note">{stat.note}</p>
                </div>
            ))}
        </div>
    );
};

export default ActiveToursStats;