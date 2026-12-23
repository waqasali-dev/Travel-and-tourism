import React, { useState } from "react";
import "./TourPlan.css";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import DirectionsBusOutlinedIcon from "@mui/icons-material/DirectionsBusOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";

const TourPlan = () => {
    const [openDays, setOpenDays] = useState([1]);

    const days = [
        {
            dkey: 1,
            dDay: "Day 1",
            dTitle: "Islamabad to Chilas via Babusar Pass",
            dText:
                "6:00 AM departure from Islamabad, riverside lunch in Naran, and afternoon crossing over Babusar Top (4,173m) with photo stops before hotel check-in at Chilas.",
            dStay: "Overnight: Chilas Deluxe Lodge",
            dMeal: "Welcome Dinner Included",
        },
        {
            dkey: 2,
            dDay: "Day 2",
            dTitle: "Junction of Three Mountain Ranges & Karimabad",
            dText:
                "Morning drive along the Karakoram Highway to the point where the Himalaya, Karakoram and Hindu Kush meet, then arrival in Karimabad by evening.",
            dStay: "Overnight: Karimabad Deluxe Lodge",
            dMeal: "Breakfast Included",
        },
        {
            dkey: 3,
            dDay: "Day 3",
            dTitle: "Altit Fort, Baltit Fort & Duikar Sunset",
            dText:
                "Guided heritage walk through Altit and Baltit forts, local lunch in the old bazaar, and sunset at Duikar Eagle's Nest.",
            dStay: "Overnight: Karimabad Deluxe Lodge",
            dMeal: "Breakfast Included",
        },
        {
            dkey: 4,
            dDay: "Day 4",
            dTitle: "Attabad Lake, Passu Cones & Khunjerab Pass",
            dText:
                "Boat ride on Attabad Lake, photo stop at the Passu Cones, and a day excursion up to Khunjerab Pass (4,693m).",
            dStay: "Overnight: Gulmit Deluxe Lodge",
            dMeal: "Breakfast Included",
        },
        {
            dkey: 5,
            dDay: "Day 5",
            dTitle: "Hussaini Bridge, Borit Lake & Return to Chilas",
            dText:
                "Walk across the Hussaini Suspension Bridge, afternoon tea at Borit Lake, then drive back down the highway to Chilas.",
            dStay: "Overnight: Chilas Deluxe Lodge",
            dMeal: "Breakfast Included",
        },
        {
            dkey: 6,
            dDay: "Day 6",
            dTitle: "Chilas to Islamabad Arrival",
            dText:
                "Early breakfast, scenic drive through Kohistan and Besham, and arrival in Islamabad by evening.",
            dStay: "Trip ends in Islamabad",
            dMeal: "Breakfast Included",
        },
    ];

    const included = [
        {
            ckey: 1,
            cIcon: <HotelOutlinedIcon />,
            cTitle: "Accommodation",
            cText:
                "5 nights in handpicked deluxe lodges in Chilas, Karimabad, and Gulmit (twin/family rooms).",
        },
        {
            ckey: 2,
            cIcon: <DirectionsBusOutlinedIcon />,
            cTitle: "Transport & Fuel",
            cText:
                "Private AC Toyota Coaster or 4x4 Prado, all fuel, mountain tolls, parking, and driver allowances.",
        },
        {
            ckey: 3,
            cIcon: <RestaurantOutlinedIcon />,
            cTitle: "Meals",
            cText:
                "Daily breakfast (5 mornings) and a traditional Hunza welcome dinner in Karimabad.",
        },
        {
            ckey: 4,
            cIcon: <LocationOnOutlinedIcon />,
            cTitle: "Guide & Ground Support",
            cText:
                "Dedicated bilingual local mountain guide plus 24/7 Islamabad & Gilgit dispatch support.",
        },
    ];

    const allOpen = openDays.length === days.length;

    const toggleDay = (key) => {
        if (openDays.includes(key)) {
            setOpenDays(openDays.filter((item) => item !== key));
        } else {
            setOpenDays([...openDays, key]);
        }
    };

    const toggleAll = () => {
        setOpenDays(allOpen ? [] : days.map((day) => day.dkey));
    };

    return (
        <div className="tour-plan">
            <div className="tour-plan-block">
                <div className="tour-plan-top">
                    <h2 className="tour-plan-title">Itinerary</h2>
                    <button type="button" className="tour-plan-expand" onClick={toggleAll}>
                        {allOpen ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
                        {allOpen ? "Collapse All" : "Expand All"}
                    </button>
                </div>

                <div className="tour-plan-card">
                    {days.map((day) => (
                        <div className="tour-plan-day" key={day.dkey}>
                            <button
                                type="button"
                                className="tour-plan-day-header"
                                onClick={() => toggleDay(day.dkey)}
                            >
                                <span className="tour-plan-day-badge">{day.dDay}</span>
                                <span className="tour-plan-day-title">{day.dTitle}</span>
                                {openDays.includes(day.dkey) ? (
                                    <KeyboardArrowUpIcon />
                                ) : (
                                    <KeyboardArrowDownIcon />
                                )}
                            </button>

                            {openDays.includes(day.dkey) && (
                                <div className="tour-plan-day-body">
                                    <p>{day.dText}</p>
                                    <div className="tour-plan-day-meta">
                                        <span>
                                            <HotelOutlinedIcon />
                                            {day.dStay}
                                        </span>
                                        <span>
                                            <RestaurantOutlinedIcon />
                                            {day.dMeal}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="tour-plan-block">
                <h2 className="tour-plan-title">What&apos;s Included</h2>

                <div className="tour-plan-card">
                    {included.map((item) => (
                        <div className="tour-plan-row" key={item.ckey}>
                            <span className="tour-plan-row-icon">{item.cIcon}</span>
                            <div>
                                <h3>{item.cTitle}</h3>
                                <p>{item.cText}</p>
                            </div>
                        </div>
                    ))}

                    <div className="tour-plan-row tour-plan-row-orange">
                        <span className="tour-plan-row-icon tour-plan-row-icon-orange">
                            {/* <RemoveCircleOutlineIcon /> */}
                        </span>
                        <div>
                            <h3>Not Included</h3>
                            <p>
                                Lunches, fort &amp; Khunjerab National Park tickets, Attabad
                                Lake boating, and personal travel insurance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TourPlan;