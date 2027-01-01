import React from "react";
import "./CustomerQueriesHeader.css";

import SearchIcon from "@mui/icons-material/Search";

const statusNames = ["All Statuses", "Open", "Replied"];

const CustomerQueriesHeader = ({
    openCount,
    filterTabs,
    filter,
    onFilterChange,
    search,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
}) => {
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
            </div>

            <div className="cq-header-search">
                <SearchIcon />
                <input
                    type="search"
                    aria-label="Search queries"
                    placeholder="Search by query ID, name or words..."
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                />
            </div>

            <div className="cq-header-tabs">
                {statusNames.map((name) => (
                    <button
                        key={name}
                        type="button"
                        className={`cq-header-tab ${statusFilter === name ? "selected" : ""}`}
                        onClick={() => onStatusFilterChange(name)}
                    >
                        {name}
                    </button>
                ))}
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