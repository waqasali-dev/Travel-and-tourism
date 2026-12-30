import React from "react";
import "./ActiveToursStats.css";
import StarIcon from "@mui/icons-material/Star";

// "2027-05-10" becomes "May 2027"
const monthName = (date) =>
    new Date(`${date}T00:00:00`).toLocaleString("en-US", { month: "short", year: "numeric" });

const ActiveToursStats = ({ tours }) => {
    const active = tours.filter((tour) => tour.is_active);

    let departures = 0;
    let booked = 0;
    let seats = 0;
    let reviews = 0;
    let ratingTotal = 0;
    const dates = [];

    active.forEach((tour) => {
        departures += tour.departures;
        booked += tour.booked;
        seats += tour.seats;
        reviews += tour.review_count;
        ratingTotal += Number(tour.rating) * tour.review_count;
        if (tour.first_date) dates.push(tour.first_date, tour.last_date);
    });

    dates.sort();

    const dateNote = dates.length
        ? `${monthName(dates[0])} – ${monthName(dates[dates.length - 1])}`
        : "No upcoming dates";

    const statsList = [
        { skey: 1, label: "Active Tours", value: active.length, note: `${tours.length - active.length} unpublished`, color: "green" },
        { skey: 2, label: "Upcoming Departures", value: departures, note: dateNote, color: "green" },
        { skey: 3, label: "Booked Seats", value: `${booked} / ${seats}`, note: `${seats ? Math.round((booked / seats) * 100) : 0}% capacity filled`, color: "orange" },
        { skey: 4, label: "Avg Guest Rating", value: reviews ? (ratingTotal / reviews).toFixed(1) : "–", note: `Across ${reviews} reviews`, color: "green", showStar: true },
    ];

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