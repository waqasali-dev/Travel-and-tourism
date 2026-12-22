import React, { useState } from "react";
import "./TourItinerary.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const TourItinerary = () => {
    const [openDay, setOpenDay] = useState(1);

    const days = [
        {
            dkey: 1,
            dDay: "Day 1",
            dTitle: "Islamabad to Chilas via Babusar Pass",
            dText:
                "6:00 AM departure from Islamabad, riverside lunch in Naran, and afternoon crossing over Babusar Top (4,173m) with photo stops before hotel check-in at Chilas.",
        },
        {
            dkey: 2,
            dDay: "Day 2",
            dTitle: "Junction of Three Mountain Ranges & Karimabad",
            dText:
                "Morning drive along the Karakoram Highway to the point where the Himalaya, Karakoram and Hindu Kush meet, then arrival in Karimabad by evening.",
        },
        {
            dkey: 3,
            dDay: "Day 3",
            dTitle: "Altit Fort, Baltit Fort & Duikar Sunset",
            dText:
                "Guided heritage walk through Altit and Baltit forts, local lunch in the old bazaar, and sunset at Duikar Eagle's Nest.",
        },
        {
            dkey: 4,
            dDay: "Day 4",
            dTitle: "Attabad Lake, Passu Cones & Khunjerab Pass",
            dText:
                "Boat ride on Attabad Lake, photo stop at the Passu Cones, and a day excursion up to Khunjerab Pass (4,693m).",
        },
        {
            dkey: 5,
            dDay: "Day 5",
            dTitle: "Hussaini Bridge, Hopper Glacier & Return to Chilas",
            dText:
                "Walk across the Hussaini Suspension Bridge, visit Hopper Glacier in Nagar, then drive back down the highway to Chilas.",
        },
        {
            dkey: 6,
            dDay: "Day 6",
            dTitle: "Chilas to Islamabad Arrival",
            dText:
                "Early breakfast, scenic drive through Kohistan and Besham, and arrival in Islamabad by evening.",
        },
    ];

    const included = [
        { ikey: 1, iText: "AC Coaster / 4x4 Transport & Fuel" },
        { ikey: 2, iText: "5 Nights Deluxe Hotel Accommodation" },
        { ikey: 3, iText: "Daily Breakfast & Welcome Dinner" },
        { ikey: 4, iText: "All Road Tolls, Parking & Driver Expenses" },
        { ikey: 5, iText: "Dedicated Local Mountain Guide" },
    ];

    const excluded = [
        { ekey: 1, eText: "Lunch & Personal Snacks" },
        { ekey: 2, eText: "Fort & Khunjerab National Park Entry Tickets" },
        { ekey: 3, eText: "Attabad Lake Boating / Jet Ski" },
        { ekey: 4, eText: "Personal Travel Insurance & Tips" },
    ];

    const toggleDay = (key) => {
        setOpenDay(openDay === key ? null : key);
    };

    return (
        <section className="tour-itinerary-section">
            <h2 className="tour-itinerary-title">Day-by-Day Itinerary</h2>

            <div className="tour-itinerary-list">
                {days.map((day) => (
                    <div className="tour-itinerary-item" key={day.dkey}>
                        <button type="button" className="tour-itinerary-header" onClick={() => toggleDay(day.dkey)} >
                            <span className="tour-itinerary-day">{day.dDay}</span>
                            <span className="tour-itinerary-day-title">{day.dTitle}</span>
                            {openDay === day.dkey ? (<KeyboardArrowUpIcon />) : (<KeyboardArrowDownIcon />)}
                        </button>

                        {openDay === day.dkey && (
                            <p className="tour-itinerary-content">{day.dText}</p>
                        )}
                    </div>
                ))}
            </div>

            <h2 className="tour-itinerary-title tour-itinerary-title-second">
                What&apos;s Included &amp; Excluded
            </h2>

            <div className="tour-itinerary-boxes">
                <div className="tour-itinerary-box tour-itinerary-box-green">
                    <h3 className="tour-itinerary-box-title">Included</h3>
                    <ul>
                        {included.map((item) => (
                            <li key={item.ikey}>
                                <CheckIcon />
                                <span>{item.iText}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="tour-itinerary-box tour-itinerary-box-orange">
                    <h3 className="tour-itinerary-box-title">Excluded</h3>
                    <ul>
                        {excluded.map((item) => (
                            <li key={item.ekey}>
                                <CloseIcon />
                                <span>{item.eText}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default TourItinerary;