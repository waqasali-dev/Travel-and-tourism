import React from "react";
import "./CustomerQueriesHeader.css";

import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const CustomerQueriesHeader = ({ openCount, canSend, filterTabs, filter, onFilterChange }) => {
    return (
        <div className="cq-header">
            <div className="cq-header-top">
                <div>
                    <div className="cq-header-title-row">
                        <h1 className="cq-header-title">Customer Queries</h1>

                        <span className="cq-header-badge">
                            {openCount} Open {openCount === 1 ? "Query" : "Queries"}
                        </span>
                    </div>

                    <p className="cq-header-desc">
                        Triage incoming questions, quote requests, and feedback submitted from the
                        Contact &amp; FAQs page.
                    </p>
                </div>

                <button
                    type="submit"
                    form="cq-reply-form"
                    className="cq-header-button"
                    disabled={!canSend}
                >
                    {canSend ? <SendIcon /> : <CheckCircleIcon />}

                    <span>{canSend ? "Send Reply" : "Reply Sent"}</span>
                </button>
            </div>

            <div className="cq-header-tabs">
                {filterTabs.map((tab) => (
                    <button
                        key={tab.fkey}
                        type="button"
                        className={`cq-header-tab ${filter === tab.name ? "selected" : ""}`}
                        onClick={() => onFilterChange(tab.name)}
                    >
                        {tab.name} ({tab.count})
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CustomerQueriesHeader;