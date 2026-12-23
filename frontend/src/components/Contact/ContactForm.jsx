import React, { useState } from "react";
import "./ContactForm.css";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const ContactForm = () => {
    const [name, setName] = useState("");
    const [contact, setContact] = useState("");
    const [issue, setIssue] = useState("General inquiry");
    const [message, setMessage] = useState("");
    const [copied, setCopied] = useState(false);

    const email = "hello@safarnorth.pk";

    const issueOptions = [
        { okey: 1, oText: "General inquiry" },
        { okey: 2, oText: "Quote request" },
        { okey: 3, oText: "Feedback" },
        { okey: 4, oText: "Other" },
    ];

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log({ name, contact, issue, message });
    };

    return (
        <section className="contact-form-section">
            <div className="contact-form-cards">
                <div className="contact-form-card contact-form-card-green">
                    <span className="contact-form-icon contact-form-icon-green">
                        <ChatOutlinedIcon />
                    </span>
                    <h3 className="contact-form-card-title">WhatsApp &amp; Call</h3>
                    <p className="contact-form-card-text">
                        Instant route advice and seat availability. Open 9:00 AM – 9:00 PM
                        PKT daily.
                    </p>
                    <code className="contact-form-code">+92 300 555 0194</code>
                    <button type="button" className="contact-form-btn-green">
                        Chat on WhatsApp
                    </button>
                </div>

                <div className="contact-form-card contact-form-card-orange">
                    <span className="contact-form-icon contact-form-icon-orange">
                        <EmailOutlinedIcon />
                    </span>
                    <h3 className="contact-form-card-title">Email for Group Quotes</h3>
                    <p className="contact-form-card-text">
                        For corporate offsites, university groups, or international travel
                        inquiries.
                    </p>
                    <code className="contact-form-code">{email}</code>
                    <button
                        type="button"
                        className="contact-form-btn-outline"
                        onClick={handleCopy}
                    >
                        {copied ? <CheckIcon /> : <ContentCopyIcon />}
                        {copied ? "Copied!" : "Copy Email Address"}
                    </button>
                </div>

                <div className="contact-form-card contact-form-card-green">
                    <span className="contact-form-icon contact-form-icon-green">
                        <LocationOnOutlinedIcon />
                    </span>
                    <h3 className="contact-form-card-title">Islamabad Office</h3>
                    <p className="contact-form-card-text">
                        Office 14, 2nd Floor, Al-Safa Plaza, F-7 Markaz (Jinnah Super),
                        Islamabad.
                    </p>
                    <div className="contact-form-pin">
                        <code>33.7215° N, 73.0561° E</code>
                        <span>F-7 Markaz Pin</span>
                    </div>
                </div>
            </div>

            <form className="contact-form-box" onSubmit={handleSubmit}>
                <div className="contact-form-box-top">
                    <div>
                        <h2 className="contact-form-title">Send a Quick Message</h2>
                        <p className="contact-form-subtitle">
                            Ask about upcoming dates, road conditions, or custom group rates.
                        </p>
                    </div>

                    <span className="contact-form-reply">
                        <AccessTimeIcon />
                        Replies within 2 hours (9 AM – 9 PM PKT)
                    </span>
                </div>

                <div className="contact-form-fields">
                    <div className="contact-form-field">
                        <label htmlFor="contact-form-name">Your Name</label>
                        <input
                            id="contact-form-name"
                            type="text"
                            placeholder="e.g., Usman Tariq"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                        />
                    </div>

                    <div className="contact-form-field">
                        <label htmlFor="contact-form-contact">WhatsApp or Email</label>
                        <input
                            id="contact-form-contact"
                            type="text"
                            placeholder="+92 300 ... or email"
                            value={contact}
                            onChange={(event) => setContact(event.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="contact-form-issue">
                    <p className="contact-form-issue-label">Issue</p>
                    <div className="contact-form-issue-grid" role="radiogroup">
                        {issueOptions.map((option) => (
                            <label
                                key={option.okey}
                                className={`contact-form-option ${issue === option.oText ? "contact-form-option-active" : ""
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="contact-form-issue"
                                    value={option.oText}
                                    checked={issue === option.oText}
                                    onChange={(event) => setIssue(event.target.value)}
                                />
                                <span>{option.oText}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="contact-form-field">
                    <label htmlFor="contact-form-message">Message</label>
                    <textarea
                        id="contact-form-message"
                        rows="4"
                        placeholder="Tell us your preferred region, travel month, or group size..."
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        required
                    />
                </div>

                <div className="contact-form-bottom">
                    <span className="contact-form-note">
                        Direct response from our Islamabad trip desk—no automated bots.
                    </span>
                    <button type="submit" className="contact-form-btn-orange">
                        Send Inquiry
                    </button>
                </div>
            </form>
        </section>
    );
};

export default ContactForm;