import React, { useState } from "react";
import "./CustomerQueries.css";
import AdminLayout from "../AdminLayout";
import CustomerQueriesHeader from "./CustomerQueriesHeader";
import CustomerQueriesList from "./CustomerQueriesList";
import CustomerQueriesDetails from "./CustomerQueriesDetails";
import { useEffect } from "react";

const queriesData = [
    {
        qkey: 1,
        id: "QRY-2084",
        name: "Saad Qureshi",
        category: "General Inquiry",
        color: "green",
        status: "Open",
        time: "18 mins ago",
        phone: "+92 300 555 0174",
        email: "saad.q@example.com",
        preview: "Will Babusar Top be open in late May for a sedan, or do we need a 4x4?",
        message: "Salam! We are planning a 5-day family drive to Hunza in the last week of May. Will Babusar Top be open for a Toyota Corolla, or do we need to book a 4x4 via Karakoram Highway instead?",
        reply: "Wa Alaikum Assalam Saad! Babusar Top typically clears by late May or early June depending on snowfall. For a family sedan like a Corolla, we strongly recommend taking the paved Karakoram Highway via Besham and Chilas—or booking our private Prado 4x4 package so you can cross smoothly either way.",
    },
    {
        qkey: 2,
        id: "QRY-2083",
        name: "Ayesha Siddiqui",
        category: "Quote Request",
        color: "orange",
        status: "Open",
        time: "1 hour ago",
        phone: "+92 321 555 0192",
        email: "ayesha.s@example.com",
        preview: "Corporate retreat for 14 staff to Swat & Malam Jabba in August.",
        message: "Hello, we are organizing a corporate retreat for 14 staff members to Swat & Malam Jabba in August. Could you share a group quote with a private coaster, hotel options, and a 3-day itinerary?",
        reply: "",
    },
    {
        qkey: 3,
        id: "QRY-2082",
        name: "Bilal & Hira",
        category: "Feedback",
        color: "green",
        status: "Replied",
        time: "Yesterday",
        phone: "+92 333 555 0176",
        email: "bilal.hira@example.com",
        preview: "Just returned from our 6-day Hunza & Khunjerab tour. Karim was punctual...",
        message: "Just returned from our 6-day Hunza & Khunjerab tour. Karim was punctual, careful on the mountain roads, and made the whole trip feel safe. The Attabad Lake boating was our highlight. Thank you, team!",
        reply: "Thank you so much Bilal and Hira! We are delighted you enjoyed the trip. We have shared your kind words with Karim and the whole Hunza team. We hope to host you again soon.",
    },
    {
        qkey: 4,
        id: "QRY-2081",
        name: "Dr. Kamran Malik",
        category: "Other",
        color: "gray",
        status: "Open",
        time: "2 days ago",
        phone: "+92 345 555 0138",
        email: "kamran.malik@example.com",
        preview: "Do I need a separate NOC or drone clearance for Deosai & Khunjerab?",
        message: "Do I need a separate NOC or drone clearance for Deosai & Khunjerab? I would like to film short aerial clips of the plains and the pass during my trip next month.",
        reply: "",
    },
];

const filterNames = ["All", "General Inquiry", "Quote Request", "Feedback", "Other"];

const CustomerQueries = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const [queries, setQueries] = useState(queriesData);
    const [selectedId, setSelectedId] = useState(queriesData[0].id);
    const [filter, setFilter] = useState("All");

    const selected = queries.find((query) => query.id === selectedId);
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

    const handleFilterChange = (name) => {
        setFilter(name);

        let list = queries;

        if (name !== "All") {
            list = queries.filter((query) => query.category === name);
        }

        const stillVisible = list.some((query) => query.id === selectedId);

        if (!stillVisible && list.length > 0) {
            setSelectedId(list[0].id);
        }
    };

    const handleStatusChange = (id, status) => {
        setQueries(
            queries.map((query) => {
                if (query.id === id) {
                    return { ...query, status };
                }

                return query;
            })
        );
    };

    const handleSend = (id, data) => {
        console.log("Reply sent for", id, data);

        setQueries(
            queries.map((query) => {
                if (query.id === id) {
                    return { ...query, status: "Replied", reply: data.reply };
                }

                return query;
            })
        );
    };

    return (
        <AdminLayout>
            <CustomerQueriesHeader
                openCount={openCount}
                canSend={selected.status === "Open"}
                filterTabs={filterTabs}
                filter={filter}
                onFilterChange={handleFilterChange}
            />

            <div className="cq-page-body">
                <CustomerQueriesList
                    queries={visibleQueries}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                />

                <CustomerQueriesDetails
                    key={selected.id}
                    query={selected}
                    onStatusChange={handleStatusChange}
                    onSend={handleSend}
                />
            </div>
        </AdminLayout>
    );
};

export default CustomerQueries;