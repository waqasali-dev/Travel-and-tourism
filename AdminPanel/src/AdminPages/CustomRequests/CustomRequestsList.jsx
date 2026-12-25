import React from "react";
import "./CustomRequestsList.css";

const CustomRequestsList = ({ requests, selectedId, onSelect }) => {
    return (
        <div className="cr-list">
            <h2 className="cr-list-title">Incoming Requests ({requests.length})</h2>

            {requests.length === 0 && (
                <p className="cr-list-empty">No requests in this category.</p>
            )}

            {requests.map((request) => {
                const isSelected = request.id === selectedId;
                let statusClass = "sent";

                if (request.status === "Pending Quote") {
                    statusClass = "pending";
                }

                return (
                    <button
                        key={request.rkey}
                        type="button"
                        className={`cr-list-card ${isSelected ? "selected" : ""}`}
                        onClick={() => onSelect(request.id)}
                    >
                        <span className="cr-list-top">
                            <span className="cr-list-id">#{request.id}</span>
                            <span className={`cr-list-status ${statusClass}`}>{request.status}</span>
                        </span>

                        <span className="cr-list-name">{request.name}</span>

                        <span className="cr-list-meta">
                            {request.travelers} Travelers • {request.regions}
                        </span>

                        <span className="cr-list-meta">
                            {request.dates} • {request.tierShort}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default CustomRequestsList;