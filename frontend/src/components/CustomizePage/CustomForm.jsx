import React, { useState } from "react";
import "./CustomForm.css";

import CheckIcon from "@mui/icons-material/Check";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AddLocationAltIcon from "@mui/icons-material/AddLocationAlt";
// import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DeleteIcon from '@mui/icons-material/Delete';

const getMonthOptions = () => {
    const options = [];
    const today = new Date();

    for (let i = 0; i < 13; i += 1) {
        const date = new Date(today.getFullYear(), today.getMonth() + i, 1);
        const monthNumber = String(date.getMonth() + 1).padStart(2, "0");

        options.push({
            value: `${date.getFullYear()}-${monthNumber}`,
            label: date.toLocaleString("en-US", {
                month: "long",
                year: "numeric",
            }),
        });
    }

    return options;
};

const monthOptions = getMonthOptions();

const destinationsList = [
    { id: "hunza", label: "Hunza" },
    { id: "skardu", label: "Skardu" },
    { id: "swat", label: "Swat" },
    { id: "naran", label: "Naran" },
    { id: "fairy-meadows", label: "Fairy Meadows" },
];

const hotelTiers = [
    {
        id: "standard",
        label: "Standard",
        desc: "Clean, family-run guesthouses & lodges",
    },
    {
        id: "deluxe",
        label: "Deluxe",
        desc: "3–4 star scenic valley-view retreats",
    },
    {
        id: "luxury",
        label: "Luxury",
        desc: "Serena, Luxus Attabad & heritage forts",
    },
];

const transportTypes = [
    {
        id: "sedan",
        label: "Sedan / 4x4 Prado",
        desc: "Ideal for 2–4 travelers",
    },
    {
        id: "grand-cabin",
        label: "Toyota Grand Cabin",
        desc: "High-roof comfort for 6–10 guests",
    },
    {
        id: "coaster",
        label: "Saloon Coaster",
        desc: "Corporate & large groups (12–24)",
    },
];

const startingStays = [
    {
        id: 1,
        from: 1,
        to: 4,
        location: "hunza",
        notes: "Altit Fort heritage walk, Attabad Lake boating, and Passu Cones day trip.",
    },
    {
        id: 2,
        from: 5,
        to: 9,
        location: "skardu",
        notes: "Shangrila Resort, Upper Kachura Lake, Shigar Fort, and Deosai Plains 4x4 safari.",
    },
];

const getStayDays = (stay) => {
    const total = Number(stay.to) - Number(stay.from) + 1;

    if (total > 0) {
        return total;
    }

    return 0;
};

const CustomForm = () => {
    const [selectedDestinations, setSelectedDestinations] = useState(["hunza"]);

    const [month, setMonth] = useState(monthOptions[0].value);
    const [days, setDays] = useState(6);
    const [adults, setAdults] = useState(4);
    const [kids, setKids] = useState(2);

    const [hotelTier, setHotelTier] = useState("deluxe");
    const [transportType, setTransportType] = useState("grand-cabin");

    const [stays, setStays] = useState(startingStays);

    const [fullName, setFullName] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [email, setEmail] = useState("");
    const [notes, setNotes] = useState("");

    const [submitted, setSubmitted] = useState(false);

    const plannedDays = stays.reduce((sum, stay) => sum + getStayDays(stay), 0);

    const handleDestinationToggle = (id) => {
        setSelectedDestinations((previous) => {
            if (previous.includes(id)) {
                return previous.filter((destinationId) => destinationId !== id);
            }

            return [...previous, id];
        });
    };

    const handleAddStay = () => {
        let nextDay = 1;

        if (stays.length > 0) {
            nextDay = Number(stays[stays.length - 1].to) + 1;
        }

        const newStay = {
            id: Date.now(),
            from: nextDay,
            to: nextDay,
            location: "",
            notes: "",
        };

        setStays([...stays, newStay]);
    };

    const handleRemoveStay = (id) => {
        setStays(stays.filter((stay) => stay.id !== id));
    };

    const handleStayChange = (id, field, value) => {
        setStays(
            stays.map((stay) => {
                if (stay.id === id) {
                    return { ...stay, [field]: value };
                }

                return stay;
            })
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = {
            destinations: selectedDestinations,
            month,
            days,
            adults,
            kids,
            hotelTier,
            transportType,
            stays,
            fullName,
            whatsapp,
            email,
            notes,
        };

        console.log("Custom Trip Request:", formData);
        setSubmitted(true);
    };

    return (
        <section className="cf-page-section">
            <div className="cf-container-wrap">
                <form className="cf-main-card" onSubmit={handleSubmit}>
                    <div className="cf-step-block">
                        <div className="cf-step-header">
                            <div className="cf-step-header-left">
                                <span className="cf-step-badge green">1</span>

                                <div className="cf-step-header-text">
                                    <h2 className="cf-step-title">Trip Basics</h2>
                                    <p className="cf-step-desc">
                                        Select all regions you want to include and your tentative dates.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="cf-field-group">
                            <span className="cf-field-label">
                                Preferred Destinations (Multi-select)
                            </span>

                            <div className="cf-pills-row">
                                {destinationsList.map((destination) => {
                                    const isChecked = selectedDestinations.includes(destination.id);

                                    return (
                                        <label
                                            key={destination.id}
                                            className={`cf-dest-pill ${isChecked ? "active" : ""}`}
                                        >
                                            <input
                                                type="checkbox"
                                                className="cf-dest-input"
                                                value={destination.id}
                                                checked={isChecked}
                                                onChange={() => handleDestinationToggle(destination.id)}
                                            />

                                            <span className="cf-pill-checkbox">
                                                {isChecked && <CheckIcon />}
                                            </span>

                                            <span>{destination.label}</span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="cf-grid-4">
                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="tentative-month">
                                    Tentative Month
                                </label>

                                <div className="cf-select-box">
                                    <select
                                        id="tentative-month"
                                        className="cf-input-field cf-select"
                                        value={month}
                                        onChange={(event) => setMonth(event.target.value)}
                                    >
                                        {monthOptions.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>

                                    <ExpandMoreIcon className="cf-select-icon" />
                                </div>
                            </div>

                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="trip-days">
                                    Number of Days
                                </label>

                                <input
                                    id="trip-days"
                                    type="number"
                                    min="1"
                                    className="cf-input-field"
                                    value={days}
                                    onChange={(event) => setDays(event.target.value)}
                                />
                            </div>

                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="trip-adults">
                                    Adults
                                </label>

                                <input
                                    id="trip-adults"
                                    type="number"
                                    min="1"
                                    className="cf-input-field"
                                    value={adults}
                                    onChange={(event) => setAdults(event.target.value)}
                                />
                            </div>

                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="trip-kids">
                                    Kids (Under 12)
                                </label>

                                <input
                                    id="trip-kids"
                                    type="number"
                                    min="0"
                                    className="cf-input-field"
                                    value={kids}
                                    onChange={(event) => setKids(event.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="cf-step-block">
                        <div className="cf-step-header">
                            <div className="cf-step-header-left">
                                <span className="cf-step-badge green">2</span>

                                <div className="cf-step-header-text">
                                    <h2 className="cf-step-title">Stay &amp; Transport Preferences</h2>
                                    <p className="cf-step-desc">
                                        Choose the comfort level and vehicle suited for your group size.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="cf-field-group">
                            <span className="cf-field-label">Hotel Tier</span>

                            <div className="cf-grid-3">
                                {hotelTiers.map((tier) => {
                                    const isSelected = hotelTier === tier.id;

                                    return (
                                        <label
                                            key={tier.id}
                                            className={`cf-choice-card ${isSelected ? "selected" : ""}`}
                                        >
                                            <input
                                                type="radio"
                                                name="hotelTier"
                                                value={tier.id}
                                                className="cf-choice-input"
                                                checked={isSelected}
                                                onChange={() => setHotelTier(tier.id)}
                                            />

                                            <span className="cf-radio-circle">
                                                {isSelected && <span className="cf-radio-dot" />}
                                            </span>

                                            <span className="cf-choice-info">
                                                <span className="cf-choice-title">{tier.label}</span>
                                                <span className="cf-choice-desc">{tier.desc}</span>
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="cf-field-group">
                            <span className="cf-field-label">Transport Type</span>

                            <div className="cf-grid-3">
                                {transportTypes.map((transport) => {
                                    const isSelected = transportType === transport.id;

                                    return (
                                        <label
                                            key={transport.id}
                                            className={`cf-choice-card ${isSelected ? "selected" : ""}`}
                                        >
                                            <input
                                                type="radio"
                                                name="transportType"
                                                value={transport.id}
                                                className="cf-choice-input"
                                                checked={isSelected}
                                                onChange={() => setTransportType(transport.id)}
                                            />

                                            <span className="cf-radio-circle">
                                                {isSelected && <span className="cf-radio-dot" />}
                                            </span>

                                            <span className="cf-choice-info">
                                                <span className="cf-choice-title">{transport.label}</span>
                                                <span className="cf-choice-desc">{transport.desc}</span>
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="cf-step-block">
                        <div className="cf-step-header">
                            <div className="cf-step-header-left">
                                <span className="cf-step-badge green">3</span>

                                <div className="cf-step-header-text">
                                    <h2 className="cf-step-title">Plan Your Own Itinerary (Optional)</h2>
                                    <p className="cf-step-desc">
                                        Set how many days you want to stay at each location (e.g., Days 1–4 in
                                        Hunza, Days 5–9 in Skardu).
                                    </p>
                                </div>
                            </div>

                            <div className="cf-step-header-right">
                                <span className="cf-planned-badge">{plannedDays} Days Planned</span>

                                <button type="button" className="cf-add-button" onClick={handleAddStay}>
                                    <AddLocationAltIcon />
                                    <span>Add Location Stay</span>
                                </button>
                            </div>
                        </div>

                        <div className="cf-stay-list">
                            {stays.length === 0 && (
                                <p className="cf-stay-empty">
                                    No stays added yet. Click "Add Location Stay" to start planning.
                                </p>
                            )}

                            {stays.map((stay, index) => {
                                const stayDays = getStayDays(stay);
                                let badgeColor = "green";

                                if (index % 2 === 1) {
                                    badgeColor = "orange";
                                }

                                return (
                                    <div key={stay.id} className="cf-stay-block">
                                        <div className="cf-stay-top">
                                            <div className="cf-stay-top-left">
                                                <span className={`cf-stay-badge ${badgeColor}`}>
                                                    Days {stay.from} – {stay.to} ({stayDays}{" "}
                                                    {stayDays === 1 ? "Day" : "Days"})
                                                </span>

                                                <label className="cf-day-label">
                                                    <span>From Day</span>
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        max="30"
                                                        className="cf-day-input"
                                                        value={stay.from}
                                                        onChange={(event) =>
                                                            handleStayChange(stay.id, "from", event.target.value)
                                                        }
                                                    />
                                                </label>

                                                <label className="cf-day-label">
                                                    <span>To Day</span>
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        max="30"
                                                        className="cf-day-input"
                                                        value={stay.to}
                                                        onChange={(event) =>
                                                            handleStayChange(stay.id, "to", event.target.value)
                                                        }
                                                    />
                                                </label>
                                            </div>

                                            <button
                                                type="button"
                                                className="cf-remove-button"
                                                onClick={() => handleRemoveStay(stay.id)}
                                            >
                                                <DeleteIcon sx={{ width: "14px", height: "14px" }} />
                                                <span>Remove</span>
                                            </button>
                                        </div>

                                        <div className="cf-stay-fields">
                                            <div className="cf-stay-location">
                                                <label className="cf-small-label">Location / Valley</label>

                                                <div className="cf-select-box">
                                                    <select
                                                        className="cf-stay-input cf-stay-select"
                                                        value={stay.location}
                                                        onChange={(event) =>
                                                            handleStayChange(stay.id, "location", event.target.value)
                                                        }
                                                    >
                                                        <option value="">Select a location</option>

                                                        {destinationsList.map((destination) => (
                                                            <option key={destination.id} value={destination.id}>
                                                                {destination.label}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    <ExpandMoreIcon className="cf-select-icon" />
                                                </div>
                                            </div>

                                            <div className="cf-stay-notes">
                                                <label className="cf-small-label">
                                                    What You Want to Do / Stay Notes
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Key spots, pace, or hotel preference..."
                                                    className="cf-stay-input"
                                                    value={stay.notes}
                                                    onChange={(event) =>
                                                        handleStayChange(stay.id, "notes", event.target.value)
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="cf-step-block">
                        <div className="cf-step-header">
                            <div className="cf-step-header-left">
                                <span className="cf-step-badge orange">4</span>

                                <div className="cf-step-header-text">
                                    <h2 className="cf-step-title">Your Contact Details</h2>
                                    <p className="cf-step-desc">
                                        Where should our planner send your PDF itinerary and quote?
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="cf-grid-3">
                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="full-name">
                                    Full Name
                                </label>

                                <input
                                    id="full-name"
                                    type="text"
                                    placeholder="e.g., Ayesha Siddiqui"
                                    className="cf-input-field"
                                    value={fullName}
                                    onChange={(event) => setFullName(event.target.value)}
                                    required
                                />
                            </div>

                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="whatsapp-number">
                                    WhatsApp Number
                                </label>

                                <input
                                    id="whatsapp-number"
                                    type="tel"
                                    placeholder="+92 300 000 0000"
                                    className="cf-input-field"
                                    value={whatsapp}
                                    onChange={(event) => setWhatsapp(event.target.value)}
                                    required
                                />
                            </div>

                            <div className="cf-input-wrap">
                                <label className="cf-field-label" htmlFor="email-address">
                                    Email Address
                                </label>

                                <input
                                    id="email-address"
                                    type="email"
                                    placeholder="you@example.com"
                                    className="cf-input-field"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="cf-field-group">
                            <label className="cf-field-label" htmlFor="special-requests">
                                Special Requests or Notes (Optional)
                            </label>

                            <textarea
                                id="special-requests"
                                rows="3"
                                placeholder="Elderly travelers, flight preferences to Gilgit/Skardu, honeymoon setup, or dietary needs..."
                                className="cf-input-field cf-textarea"
                                value={notes}
                                onChange={(event) => setNotes(event.target.value)}
                            />
                        </div>

                        <div className="cf-form-footer">
                            <div className="cf-info-pill">
                                <InfoOutlinedIcon className="cf-info-icon" />

                                <span>
                                    No advance payment required to receive a custom quote within 24 hours.
                                </span>
                            </div>

                            <button type="submit" className="cf-submit-button">
                                Request Custom Itinerary
                            </button>
                        </div>

                        {submitted && (
                            <div className="cf-feedback">
                                {/* <CheckCircleOutlineIcon /> */}

                                <span>
                                    Thank you! Your custom trip brief has been assigned to a senior planner in
                                    Islamabad. Expect your tailored PDF itinerary within 24 hours.
                                </span>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
};

export default CustomForm;