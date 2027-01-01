import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomRequests.css";
import AdminLayout from "../AdminLayout";
import CustomRequestsHeader from "./CustomRequestsHeader";
import CustomRequestsList from "./CustomRequestsList";
import CustomRequestsDetails from "./CustomRequestsDetails";
import CustomRequestsSkeleton from "./CustomRequestsSkeleton";

const API = "http://localhost:5000/api/admin/custom-requests";

const filterNames = ["All", "Pending Quote", "Quote Sent"];

const statusNames = {
    pending_quote: "Pending Quote",
    quote_sent: "Quote Sent",
    confirmed: "Confirmed",
    archived: "Archived",
};

const showDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const makeRequest = (row, allBlocks) => {
    const blocks = allBlocks.filter((block) => block.request_id === row.id);
    const customerBlocks = blocks.filter((block) => block.created_by_role === "customer");
    const adminBlocks = blocks.filter((block) => block.created_by_role === "admin");

    const planBlocks = adminBlocks.length > 0 ? adminBlocks : customerBlocks;

    return {
        rkey: row.id,
        id: row.request_code,
        name: row.customer_name,
        phone: row.customer_whatsapp,
        email: row.customer_email,
        travelers: row.travelers_count,
        regions: row.destinations_csv,
        dates: `${showDate(row.start_text)} – ${showDate(row.end_text)} (tentative)`,
        tier: row.hotel_tier,
        tierShort: row.hotel_tier,
        notes: row.special_notes || "No notes",
        status: statusNames[row.status],
        price: row.quote_per_person_pkr || "",
        inclusions: row.quote_inclusions || `Transport: ${row.transport_preference}`,

        requestedStays: customerBlocks.map((block) => ({
            skey: block.id,
            days: `Days ${block.day_from} – ${block.day_to}`,
            title: block.location_name,
            text: block.plan_notes || "No notes",
        })),

        itinerary: planBlocks.map((block) => ({
            id: block.id,
            from: block.day_from,
            to: block.day_to,
            title: block.location_name,
            description: block.plan_notes,
            hotel: block.hotel || "",
            meals: block.meals || "",
        })),
    };
};

const CustomRequests = () => {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [filter, setFilter] = useState("All");
    const [message, setMessage] = useState("Loading requests...");
    const [whatsappLink, setWhatsappLink] = useState("");
    const [sending, setSending] = useState(false);

    const callServer = async (url, method = "GET", body) => {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
            body: body ? JSON.stringify(body) : undefined,
        });

        if (response.status === 401) {
            localStorage.removeItem("adminToken");
            navigate("/");
        }

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return data;
    };

    const loadRequests = async () => {
        const data = await callServer(API);
        setRequests(data.requests.map((row) => makeRequest(row, data.blocks)));
        window.dispatchEvent(new Event("adminCountsChanged"));
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        loadRequests()
            .then(() => setMessage(""))
            .catch((error) => setMessage(error.message));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const pendingCount = requests.filter((request) => request.status === "Pending Quote").length;

    const filterTabs = filterNames.map((name) => {
        let count = requests.length;

        if (name !== "All") {
            count = requests.filter((request) => request.status === name).length;
        }

        return { fkey: name, name, count };
    });

    let visibleRequests = requests;

    if (filter !== "All") {
        visibleRequests = requests.filter((request) => request.status === filter);
    }

    const selected = visibleRequests.find((request) => request.id === selectedId);

    const handleSelect = (id) => {
        setSelectedId(id);
        setMessage("");
        setWhatsappLink("");
    };

    const handleFilterChange = (name) => {
        setFilter(name);
        setMessage("");
        setSelectedId("");
        setWhatsappLink("");
    };

    const handleSend = async (id, quote) => {
        if (sending) return;
        setSending(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setMessage("Sending...");
        setWhatsappLink("");

        const request = requests.find((item) => item.id === id);

        try {
            const result = await callServer(`${API}/${id}/quote`, "POST", quote);
            setSelectedId(id);

            if (result.whatsappSent) {
                setMessage("Quote sent by email and WhatsApp.");
            } else {
                // Automatic sending failed, so show the manual link
                setMessage("Quote emailed to the customer.");

                const number = request.phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "92");
                const text = `Hello ${request.name}, we have emailed your tour quote (${id}). Total: PKR ${quote.total.toLocaleString("en-US")}.`;
                setWhatsappLink(`https://wa.me/${number}?text=${encodeURIComponent(text)}`);
            }

            await loadRequests();
        } catch (error) {
            setMessage(error.message);
        }

        setSending(false);
    };

    return (
        <AdminLayout>
            <CustomRequestsHeader
                pendingCount={pendingCount}
                filterTabs={filterTabs}
                filter={filter}
                onFilterChange={handleFilterChange}
            />

            {message && (
                <p role="status">
                    {message}{" "}
                    {whatsappLink && (
                        <a href={whatsappLink} target="_blank" rel="noreferrer">Also send on WhatsApp</a>
                    )}
                </p>
            )}

            <div className="cr-page-body">
                <CustomRequestsList
                    requests={visibleRequests}
                    selectedId={selected?.id}
                    onSelect={handleSelect}
                />

                {selected ? (
                    <CustomRequestsDetails key={selected.id} request={selected} onSend={handleSend} />
                ) : (
                    <CustomRequestsSkeleton />
                )}
            </div>
        </AdminLayout>
    );
};

export default CustomRequests;