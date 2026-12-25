import React from "react";
import "./CustomerQueriesList.css";

const CustomerQueriesList = ({ queries, selectedId, onSelect }) => {
    return (
        <div className="cq-list">
            <h2 className="cq-list-title">Inbox ({queries.length})</h2>

            {queries.length === 0 && (
                <p className="cq-list-empty">No queries in this category.</p>
            )}

            {queries.map((query) => {
                const isSelected = query.id === selectedId;
                let statusClass = "replied";

                if (query.status === "Open") {
                    statusClass = "open";
                }

                return (
                    <button
                        key={query.qkey}
                        type="button"
                        className={`cq-list-card ${isSelected ? "selected" : ""}`}
                        onClick={() => onSelect(query.id)}
                    >
                        <span className="cq-list-top">
                            <span className="cq-list-id">#{query.id}</span>
                            <span className={`cq-list-status ${statusClass}`}>{query.status}</span>
                        </span>

                        <span className="cq-list-name">{query.name}</span>

                        <span className="cq-list-preview">{query.preview}</span>

                        <span className="cq-list-bottom">
                            <span className={`cq-list-category ${query.color}`}>{query.category}</span>
                            <span className="cq-list-time">{query.time}</span>
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default CustomerQueriesList;