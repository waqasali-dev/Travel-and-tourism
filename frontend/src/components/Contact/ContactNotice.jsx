import React from "react";
import "./ContactNotice.css";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import CloseIcon from "@mui/icons-material/Close";

const ContactNotice = ({ type, title, text, onClose }) => {
    return (
        <div className={`contact-notice contact-notice-${type}`} role="alert">
            <span className="contact-notice-icon">
                {type === "success" ? <CheckCircleIcon /> : <ErrorIcon />}
            </span>

            <div className="contact-notice-body">
                <h4 className="contact-notice-title">{title}</h4>
                <p className="contact-notice-text">{text}</p>
            </div>

            <button
                type="button"
                className="contact-notice-close"
                onClick={onClose}
                aria-label="Close notification"
            >
                <CloseIcon fontSize="small" />
            </button>
        </div>
    );
};

export default ContactNotice;