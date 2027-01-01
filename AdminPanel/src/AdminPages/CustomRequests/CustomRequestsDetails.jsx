import React, { useState } from "react";
import "./CustomRequestsDetails.css";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const getDayCount = (stay) => {
    const total = Number(stay.to) - Number(stay.from) + 1;

    if (total > 0) {
        return total;
    }

    return 0;
};

const CustomRequestsDetails = ({ request, onSend }) => {
    const [price, setPrice] = useState(request.price);
    const [stays, setStays] = useState(request.itinerary);
    const [inclusions, setInclusions] = useState(request.inclusions);

    const total = Number(price) * request.travelers;
    const deposit = Math.round(total * 0.3);
    const canSend = request.status === "Pending Quote";

    const infoItems = [
        { ikey: 1, label: "Group Size", value: `${request.travelers} Travelers` },
        { ikey: 2, label: "Regions", value: request.regions },
        { ikey: 3, label: "Travel Dates", value: request.dates },
        { ikey: 4, label: "Stay Tier", value: request.tier },
    ];

    const handleAddStay = () => {
        let nextDay = 1;

        if (stays.length > 0) {
            nextDay = Number(stays[stays.length - 1].to) + 1;
        }

        const newStay = {
            id: Date.now(),
            from: nextDay,
            to: nextDay,
            title: "",
            description: "",
            hotel: "",
            meals: "",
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

        onSend(request.id, { price, total, deposit, stays, inclusions });
    };

    return (
        <div className="cr-detail">
            <div className="cr-detail-card">
                <h2 className="cr-detail-name">
                    Request #{request.id} — {request.name}
                </h2>

                <p className="cr-detail-contact">
                    {request.phone} • {request.email}
                </p>

                <div className="cr-detail-info">
                    {infoItems.map((item) => (
                        <div key={item.ikey}>
                            <p className="cr-detail-info-label">{item.label}</p>
                            <p className="cr-detail-info-value">{item.value}</p>
                        </div>
                    ))}
                </div>

                <div className="cr-detail-notes">
                    <strong>Traveler Notes:</strong> {request.notes}
                </div>

                <div className="cr-detail-plan-head">
                    <p className="cr-detail-info-label">Customer's Requested Stay Plan</p>
                    <p className="cr-detail-info-label">Submitted via Custom Trip Planner</p>
                </div>

                <div className="cr-detail-plan-grid">
                    {request.requestedStays.map((stay, index) => (
                        <div key={stay.skey} className="cr-detail-plan-card">
                            <span
                                className={`cr-detail-day-badge ${index % 2 === 0 ? "green" : "orange"}`}
                            >
                                {stay.days}
                            </span>

                            <h3 className="cr-detail-plan-title">{stay.title}</h3>
                            <p className="cr-detail-plan-text">{stay.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <form id="cr-quote-form" className="cr-detail-form" onSubmit={handleSubmit}>
                <div className="cr-detail-card">
                    <div className="cr-detail-card-head">
                        <h2 className="cr-detail-section-title">1. Per-Person Price &amp; Group Quote</h2>
                        <span className="cr-detail-small-note">30% Deposit Basis</span>
                    </div>

                    <div className="cr-detail-price-grid">
                        <div className="cr-detail-field">
                            <label className="cr-detail-info-label" htmlFor="cr-price">
                                Per-Person Price (PKR)
                            </label>

                            <input
                                id="cr-price"
                                type="number"
                                min="0"
                                className="cr-detail-input"
                                value={price}
                                onChange={(event) => setPrice(event.target.value)}
                                required
                            />
                        </div>

                        <div className="cr-detail-field">
                            <p className="cr-detail-info-label">Total Group Quote</p>
                            <p className="cr-detail-box green">PKR {total.toLocaleString("en-US")}</p>
                        </div>

                        <div className="cr-detail-field">
                            <p className="cr-detail-info-label">30% Deposit to Confirm</p>
                            <p className="cr-detail-box orange">PKR {deposit.toLocaleString("en-US")}</p>
                        </div>
                    </div>
                </div>

                <div className="cr-detail-card">
                    <div className="cr-detail-card-head">
                        <div>
                            <h2 className="cr-detail-section-title">2. Complete Custom Itinerary</h2>
                            <p className="cr-detail-section-desc">
                                Structured by the customer's selected day ranges, stays, and transport.
                            </p>
                        </div>

                        <button type="button" className="cr-detail-add-button" onClick={handleAddStay}>
                            <AddIcon />
                            <span>Add Day Range</span>
                        </button>
                    </div>

                    {stays.length === 0 && (
                        <p className="cr-detail-empty">
                            No day ranges yet. Click "Add Day Range" to start the itinerary.
                        </p>
                    )}

                    {stays.map((stay, index) => {
                        const dayCount = getDayCount(stay);

                        return (
                            <div key={stay.id} className="cr-detail-stay">
                                <div className="cr-detail-stay-top">
                                    <div className="cr-detail-stay-top-left">
                                        <span
                                            className={`cr-detail-day-badge ${index % 2 === 0 ? "green" : "orange"}`}
                                        >
                                            Days {stay.from} – {stay.to} ({dayCount}{" "}
                                            {dayCount === 1 ? "Day" : "Days"})
                                        </span>

                                        <label className="cr-detail-day-label">
                                            <span>From</span>
                                            <input
                                                type="number"
                                                min="1"
                                                className="cr-detail-day-input"
                                                value={stay.from}
                                                onChange={(event) =>
                                                    handleStayChange(stay.id, "from", event.target.value)
                                                }
                                            />
                                        </label>

                                        <label className="cr-detail-day-label">
                                            <span>To</span>
                                            <input
                                                type="number"
                                                min="1"
                                                className="cr-detail-day-input"
                                                value={stay.to}
                                                onChange={(event) =>
                                                    handleStayChange(stay.id, "to", event.target.value)
                                                }
                                            />
                                        </label>
                                    </div>

                                    <button
                                        type="button"
                                        className="cr-detail-remove-button"
                                        onClick={() => handleRemoveStay(stay.id)}
                                    >
                                        <DeleteIcon />
                                        <span>Remove</span>
                                    </button>
                                </div>

                                <input
                                    type="text"
                                    aria-label="Location title"
                                    placeholder="e.g., Hunza Valley"
                                    className="cr-detail-stay-title"
                                    value={stay.title}
                                    onChange={(event) =>
                                        handleStayChange(stay.id, "title", event.target.value)
                                    }
                                />

                                <textarea
                                    rows="3"
                                    aria-label="Day description"
                                    placeholder="What happens during these days..."
                                    className="cr-detail-stay-input"
                                    value={stay.description}
                                    onChange={(event) =>
                                        handleStayChange(stay.id, "description", event.target.value)
                                    }
                                />

                                <div className="cr-detail-stay-row">
                                    <input
                                        type="text"
                                        aria-label="Hotel"
                                        placeholder="Hotel / stay"
                                        className="cr-detail-stay-input"
                                        value={stay.hotel}
                                        onChange={(event) =>
                                            handleStayChange(stay.id, "hotel", event.target.value)
                                        }
                                    />

                                    <input
                                        type="text"
                                        aria-label="Meals"
                                        placeholder="Meals"
                                        className="cr-detail-stay-input"
                                        value={stay.meals}
                                        onChange={(event) =>
                                            handleStayChange(stay.id, "meals", event.target.value)
                                        }
                                    />
                                </div>
                            </div>
                        );
                    })}

                    <div className="cr-detail-field">
                        <label className="cr-detail-info-label" htmlFor="cr-inclusions">
                            Included Vehicles, Meals &amp; Coordinator Note
                        </label>

                        <textarea
                            id="cr-inclusions"
                            rows="3"
                            className="cr-detail-stay-input"
                            value={inclusions}
                            onChange={(event) => setInclusions(event.target.value)}
                        />
                    </div>
                </div>
                <button type="submit" className="cr-header-button" disabled={!canSend}>
                    {canSend ? <SendIcon /> : <CheckCircleIcon />}
                    <span>{canSend ? "Send Complete Itinerary & Quote" : "Quote Already Sent"}</span>
                </button>
            </form>
        </div>
    );
};

export default CustomRequestsDetails;