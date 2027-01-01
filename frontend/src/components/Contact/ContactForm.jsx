import React, { useState } from "react";
import ContactNotice from "./ContactNotice";
import "./ContactForm.css";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const email = "hello@safarnorth.pk";

const issueOptions = [
    { okey: 1, oText: "General inquiry" },
    { okey: 2, oText: "Quote request" },
    { okey: 3, oText: "Feedback" },
    { okey: 4, oText: "Other" },
];

const initialForm = {
    name: "",
    contact: "",
    issue: "General inquiry",
    message: "",
};

const ContactForm = () => {
    const [form, setForm] = useState(initialForm);
    const [copied, setCopied] = useState(false);
    const [sending, setSending] = useState(false);
    const [notice, setNotice] = useState(null);


    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSending(true);
        setNotice(null);

        try {
            const response = await fetch("http://localhost:5000/api/queries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const result = await response.json();

            if (!response.ok) {
                setNotice({
                    type: "error",
                    title: "Message not sent",
                    text: result.message || "Could not send your inquiry.",
                });
                return;
            }

            setNotice({
                type: "success",
                title: "Message sent!",
                text: `Your message has been sent to our admin team. Your reference code is ${result.data.query_code}.`,
            });
            setForm(initialForm);
        } catch (error) {
            console.error(error);
            setNotice({
                type: "error",
                title: "Message not sent",
                text: "Could not reach the server. Please try again.",
            });
        } finally {
            setSending(false);
        }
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
                    <button type="button" className="contact-form-btn-outline" onClick={handleCopy}>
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
                            value={form.name}
                            onChange={handleChange("name")}
                            maxLength={140}
                            required
                        />
                    </div>

                    <div className="contact-form-field">
                        <label htmlFor="contact-form-contact">WhatsApp or Email</label>
                        <input
                            id="contact-form-contact"
                            type="text"
                            placeholder="+92 300 ... or email"
                            value={form.contact}
                            onChange={handleChange("contact")}
                            maxLength={180}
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
                                className={`contact-form-option ${form.issue === option.oText ? "contact-form-option-active" : ""}`}
                            >
                                <input
                                    type="radio"
                                    name="contact-form-issue"
                                    value={option.oText}
                                    checked={form.issue === option.oText}
                                    onChange={handleChange("issue")}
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
                        value={form.message}
                        onChange={handleChange("message")}
                        maxLength={3000}
                        required
                    />
                </div>

                <div className="contact-form-bottom">
                    <span className="contact-form-note">
                        Direct response from our Islamabad trip desk—no automated bots.
                    </span>
                    <button type="submit" className="contact-form-btn-orange" disabled={sending}>
                        {sending ? "Sending..." : "Send Inquiry"}
                    </button>
                </div>
            </form>
            {notice && (
                <ContactNotice
                    type={notice.type}
                    title={notice.title}
                    text={notice.text}
                    onClose={() => setNotice(null)}
                />
            )}
        </section>
    );
};

export default ContactForm;