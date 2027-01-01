import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerQueries.css";
import AdminLayout from "../AdminLayout";
import CustomerQueriesHeader from "./CustomerQueriesHeader";
import CustomerQueriesList from "./CustomerQueriesList";
import CustomerQueriesDetails from "./CustomerQueriesDetails";
import CustomerQueriesSkeleton from "./CustomerQueriesSkeleton";

const API = "http://localhost:5000/api/admin/queries";

const filterNames = ["All", "General Inquiry", "Quote Request", "Feedback", "Other"];

// Change a database row into the names your components use
const makeQuery = (row) => {
    // "Quote request" becomes "Quote Request", so it matches the filter tabs
    const category =
        filterNames.find((name) => name.toLowerCase() === row.issue_category.toLowerCase()) ||
        row.issue_category;

    // Pick how we can reply, based on what the customer gave us
    let channel = "WhatsApp & Email";
    if (!row.sender_email) channel = "WhatsApp Only";
    if (!row.sender_whatsapp) channel = "Email Only";

    return {
        qkey: row.id,
        id: row.query_code,
        name: row.sender_name,
        phone: row.sender_whatsapp || "No WhatsApp",
        email: row.sender_email || "No email",
        whatsapp: row.sender_whatsapp,
        category: category,
        color: category === "Quote Request" ? "orange" : "green",
        message: row.message_body,
        preview: row.message_body.slice(0, 70),
        time: new Date(row.created_at).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" }),
        status: row.status === "open" ? "Open" : "Replied",
        reply: row.admin_reply || "",
        opsNote: row.ops_note || "",
        channel: channel,
    };
};

const CustomerQueries = () => {
    const navigate = useNavigate();
    const [queries, setQueries] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All Statuses");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [message, setMessage] = useState("");
    const [whatsappLink, setWhatsappLink] = useState("");

    // All server calls go through here, so the token is added in one place
    const callServer = async (url, method = "GET", body) => {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
            body: body ? JSON.stringify(body) : undefined,
        });

        // Token expired: go back to login
        if (response.status === 401) {
            localStorage.removeItem("adminToken");
            navigate("/");
        }

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return data;
    };

    const loadQueries = async () => {
        try {
            const result = await callServer(API);
            setQueries(result.data.map(makeQuery));
            window.dispatchEvent(new Event("adminCountsChanged"));
        } catch (error) {
            setMessage(error.message);
        }

        setLoading(false);
    };

    // Runs once when the page opens
    useEffect(() => {
        window.scrollTo(0, 0);
        loadQueries();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const openCount = queries.filter((query) => query.status === "Open").length;

    const filterTabs = filterNames.map((name) => {
        let count = queries.length;

        if (name !== "All") {
            count = queries.filter((query) => query.category === name).length;
        }

        return { fkey: name, name, count };
    });

    let visibleQueries = queries;

    if (filter !== "All") {
        visibleQueries = queries.filter((query) => query.category === filter);
    }

    // Keep only the chosen status
    if (statusFilter !== "All Statuses") {
        visibleQueries = visibleQueries.filter((query) => query.status === statusFilter);
    }

    // Keep only queries that contain every typed word
    const words = search.toLowerCase().replace("#", "").split(" ");

    visibleQueries = visibleQueries.filter((query) => {
        const text = `${query.id} ${query.name} ${query.phone} ${query.email} ${query.message} ${query.reply}`.toLowerCase();

        return words.every((word) => text.includes(word));
    });

    // Only the query the admin clicked
    const selected = visibleQueries.find((query) => query.id === selectedId);

    const clearMessage = () => {
        setMessage("");
        setWhatsappLink("");
    };

    const handleSelect = (id) => {
        setSelectedId(id);
        clearMessage();
    };

    const handleFilterChange = (name) => {
        setFilter(name);
        setSelectedId("");
        clearMessage();
    };

    const handleStatusChange = async (id, status) => {
        try {
            await callServer(`${API}/${id}/status`, "PATCH", { status: status.toLowerCase() });
            await loadQueries();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleSend = async (id, data) => {
        if (sending) return; // stops double clicks
        setSending(true);
        setWhatsappLink("");
        setMessage("Sending...");
        window.scrollTo({ top: 0, behavior: "smooth" });

        const query = queries.find((item) => item.id === id);

        try {
            const result = await callServer(`${API}/${id}/reply`, "POST", data);
            setMessage("Reply saved.");

            if (result.whatsappSent) {
                setMessage("Reply saved and sent on WhatsApp.");
            } else if (data.channel !== "Email Only" && query.whatsapp) {
                // Automatic sending failed, so show the manual link
                const number = query.whatsapp.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "92");
                setWhatsappLink(`https://wa.me/${number}?text=${encodeURIComponent(data.reply)}`);
                setMessage("Reply saved. Now send it on WhatsApp:");
            }

            await loadQueries();
        } catch (error) {
            setMessage(error.message);
        }

        setSending(false);
    };

    return (
        <AdminLayout>
            <CustomerQueriesHeader
                openCount={openCount}
                filterTabs={filterTabs}
                filter={filter}
                onFilterChange={handleFilterChange}
                search={search}
                onSearchChange={setSearch}
                statusFilter={statusFilter}
                onStatusFilterChange={(name) => {
                    setStatusFilter(name);
                    setSelectedId("");
                    clearMessage();
                }}
            />

            {message && (
                <p role="status">
                    {message}{" "}
                    {whatsappLink && (
                        <a href={whatsappLink} target="_blank" rel="noreferrer">Open WhatsApp</a>
                    )}
                </p>
            )}

            {loading && <p>Loading queries...</p>}

            <div className="cq-page-body">
                <CustomerQueriesList
                    queries={visibleQueries}
                    selectedId={selected?.id}
                    onSelect={handleSelect}
                />

                {selected ? (
                    <CustomerQueriesDetails
                        key={selected.id}
                        query={selected}
                        onStatusChange={handleStatusChange}
                        onSend={handleSend}
                    />
                ) : (
                    <CustomerQueriesSkeleton />
                )}
            </div>
        </AdminLayout>
    );
};

export default CustomerQueries;