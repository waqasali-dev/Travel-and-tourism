import React from "react";
import "./TourOverview.css";
import VerifiedIcon from '@mui/icons-material/Verified';

const TourOverview = () => {
    const highlights = [
        { hkey: 1, hText: "Private boat ride across turquoise Attabad Lake" },
        { hkey: 2, hText: "Guided heritage walk through 900-year-old Altit Fort" },
        { hkey: 3, hText: "Sunset over Rakaposhi & Ladyfinger from Duikar Eagle's Nest" },
        { hkey: 4, hText: "Day excursion to Khunjerab Pass (4,693m) & Passu Cones" },
        { hkey: 5, hText: "Hussaini Suspension Bridge & Borit Lake afternoon tea" },
    ];

    return (
        <section className="tour-overview-section">
            <h2 className="tour-overview-title">Overview &amp; Highlights</h2>

            <p className="tour-overview-text">
                Journey up the legendary Karakoram Highway from Islamabad to Upper
                Hunza, balancing scenic drives with unhurried stays in Karimabad and
                Gulmit. Built for families and small groups who want comfort without
                missing high-mountain drama.
            </p>

            <div className="tour-overview-grid">
                {highlights.map((item) => (
                    <div className="tour-overview-item" key={item.hkey}>
                        <VerifiedIcon />
                        <span>{item.hText}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TourOverview;