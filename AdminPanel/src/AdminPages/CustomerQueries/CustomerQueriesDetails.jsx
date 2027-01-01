import React, { useState } from "react";
import "./CustomerQueriesDetails.css";

import PhoneIcon from "@mui/icons-material/Phone";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const templates = [
    {
        tkey: 1,
        label: "Babusar & KKH Road Status",
        text: "Babusar Top typically clears by late May or early June depending on snowfall. For a family sedan, we recommend the paved Karakoram Highway via Besham and Chilas, or booking our private Prado 4x4 package so you can cross smoothly either way.",
    },
    {
        tkey: 2,
        label: "Corporate Quote Follow-up",
        text: "Thank you for considering Tour & Rides for your corporate retreat. We will share a detailed group quote with transport, hotels, and a day-by-day plan within 24 hours. Please confirm your final head count and preferred dates.",
    },
    {
        tkey: 3,
        label: "Drone & Park Clearance",
        text: "Drones need a separate NOC from the local authorities, and areas like Deosai and Khunjerab require a park permit. Our Islamabad desk can arrange both if you share your travel dates and equipment details at least 10 days before departure.",
    },
];

const CustomerQueriesDetails = ({ query, onStatusChange, onSend }) => {
    const [channel, setChannel] = useState(query.channel);
    const [reply, setReply] = useState(query.reply);
    const [opsNote, setOpsNote] = useState(query.opsNote);

    const canSend = query.status === "Open";

    const handleSubmit = (event) => {
        event.preventDefault();

        onSend(query.id, { channel, reply, opsNote });
    };

    return (
        <div className="cq-detail">
            <div className="cq-detail-card">
                <div className="cq-detail-title-row">
                    <h2 className="cq-detail-name">
                        Query #{query.id} — {query.name}
                    </h2>

                    <span className={`cq-detail-category ${query.color}`}>{query.category}</span>
                </div>

                <p className="cq-detail-received">Received {query.time}</p>

                <div className="cq-detail-contact-row">
                    <p className="cq-detail-contact">
                        <PhoneIcon />
                        <span>
                            {query.phone} • {query.email}
                        </span>
                    </p>

                    <label className="cq-detail-status">
                        <span>Status</span>

                        <span className="cq-detail-select-box">
                            <select
                                className="cq-detail-select"
                                value={query.status}
                                onChange={(event) => onStatusChange(query.id, event.target.value)}
                            >
                                <option value="Open">Open</option>
                                <option value="Replied">Replied</option>
                            </select>

                            <ExpandMoreIcon className="cq-detail-select-icon" />
                        </span>
                    </label>
                </div>

                <div className="cq-detail-message">
                    <p className="cq-detail-label">Customer Message</p>
                    <p className="cq-detail-message-text">{query.message}</p>
                </div>
            </div>

            <form className="cq-detail-card" onSubmit={handleSubmit}>
                <div className="cq-detail-reply-head">
                    <div>
                        <h2 className="cq-detail-section-title">Coordinator Response</h2>
                        <p className="cq-detail-section-desc">
                            Replies are delivered directly from the Islamabad trip desk.
                        </p>
                    </div>

                    <span className="cq-detail-select-box">
                        <select
                            aria-label="Delivery channel"
                            className="cq-detail-select channel"
                            value={channel}
                            onChange={(event) => setChannel(event.target.value)}
                        >
                            <option value="WhatsApp & Email">WhatsApp &amp; Email</option>
                            <option value="WhatsApp Only">WhatsApp Only</option>
                            <option value="Email Only">Email Only</option>
                        </select>

                        <ExpandMoreIcon className="cq-detail-select-icon" />
                    </span>
                </div>

                <div className="cq-detail-templates">
                    <span className="cq-detail-label">Quick Templates:</span>

                    {templates.map((template) => (
                        <button
                            key={template.tkey}
                            type="button"
                            className="cq-detail-template-button"
                            onClick={() => setReply(template.text)}
                        >
                            {template.label}
                        </button>
                    ))}
                </div>

                <div className="cq-detail-field">
                    <label className="cq-detail-field-label" htmlFor="cq-reply">
                        Reply Message
                    </label>

                    <textarea
                        id="cq-reply"
                        rows="6"
                        className="cq-detail-textarea"
                        placeholder="Type your reply to the customer..."
                        value={reply}
                        onChange={(event) => setReply(event.target.value)}
                        required
                    />
                </div>

                <div className="cq-detail-field">
                    <label className="cq-detail-field-label" htmlFor="cq-ops-note">
                        Internal Ops Note (not sent to customer)
                    </label>

                    <input
                        id="cq-ops-note"
                        type="text"
                        className="cq-detail-input"
                        placeholder="e.g., Follow up on WhatsApp with May road advisory..."
                        value={opsNote}
                        onChange={(event) => setOpsNote(event.target.value)}
                    />
                </div>

                <button type="submit" className="cq-header-button" disabled={!canSend}>
                    {canSend ? <SendIcon /> : <CheckCircleIcon />}
                    <span>{canSend ? "Send Reply" : "Reply Sent"}</span>
                </button>
            </form>
        </div>
    );
};

export default CustomerQueriesDetails;