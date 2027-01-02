import React, { useEffect, useMemo, useState } from "react";
import "./TourPlan.css";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import DirectionsBusOutlinedIcon from "@mui/icons-material/DirectionsBusOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';

const asList = (value) => (Array.isArray(value) ? value : []);

const asText = (item) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
        return item.text || item.title || item.name || item.description || "";
    }
    return "";
};

const TourPlan = ({ itinerary = [], included = [], excluded = [] }) => {
    const [openDays, setOpenDays] = useState([]);

    const days = useMemo(
        () =>
            asList(itinerary).map((day, index) => ({
                dkey: day.day_number ?? index + 1,
                dDay: `Day ${day.day_number ?? index + 1}`,
                dTitle: day.day_title || "",
                dText: day.description || "",
                dStay: day.overnight_hotel ? `Overnight: ${day.overnight_hotel}` : "",
                dMeal: day.meals_included || "",
            })),
        [itinerary]
    );

    const includedRows = useMemo(() => {
        const icons = [
            <HotelOutlinedIcon />,
            <DirectionsBusOutlinedIcon />,
            <RestaurantOutlinedIcon />,
            <LocationOnOutlinedIcon />,
        ];
        return asList(included)
            .map(asText)
            .filter(Boolean)
            .map((text, index) => ({
                ckey: index + 1,
                cIcon: icons[index % icons.length],
                cTitle: text,
            }));
    }, [included]);

    const excludedText = useMemo(
        () => asList(excluded).map(asText).filter(Boolean).join(", "),
        [excluded]
    );

    useEffect(() => {
        setOpenDays(days.length ? [days[0].dkey] : []);
    }, [days]);

    const allOpen = days.length > 0 && openDays.length === days.length;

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
            <div id="tour-plan-itinerary" className="tour-plan-block">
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
                                    {(day.dStay || day.dMeal) && (
                                        <div className="tour-plan-day-meta">
                                            {day.dStay && (
                                                <span>
                                                    <HotelOutlinedIcon />
                                                    {day.dStay}
                                                </span>
                                            )}
                                            {day.dMeal && (
                                                <span>
                                                    <RestaurantOutlinedIcon />
                                                    {day.dMeal}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="tour-plan-block">
                <h2 className="tour-plan-title">What&apos;s Included</h2>

                <div className="tour-plan-card">
                    {includedRows.map((item) => (
                        <div className="tour-plan-row" key={item.ckey}>
                            <span className="tour-plan-row-icon">{item.cIcon}</span>
                            <div>
                                <h3>{item.cTitle}</h3>
                            </div>
                        </div>
                    ))}

                    {excludedText && (
                        <div className="tour-plan-row tour-plan-row-orange">
                            <span className="tour-plan-row-icon tour-plan-row-icon-orange" ><RemoveCircleIcon /></span>

                            <div>
                                <h3>Not Included</h3>
                                <p>{excludedText}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TourPlan;