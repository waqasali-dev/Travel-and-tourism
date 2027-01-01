import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../AdminLayout";
import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";
import DashboardTours from "./DashboardTours";
import DashboardQueries from "./DashboardQueries";

const API = "http://localhost:5000/api/admin";

const showDate = (value) =>
    value
        ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
        : "Not scheduled";

const newestFirst = (a, b) => new Date(b.created_at) - new Date(a.created_at);

const makeTour = (row) => {
    const maxPeople = Number(row.max_spots) || 0;
    const spots = Number(row.spots_left) || 0;

    return {
        id: row.id,
        name: row.title,
        price: Number(row.price_per_person_pkr),
        next: showDate(row.first_date),
        days: row.duration_days,
        nights: row.duration_nights,
        maxPeople: maxPeople,
        spots: spots,
        booked: maxPeople - spots,
        rating: Number(row.rating) || 0,
        fillingFast: row.departure_status === "filling_fast" || (maxPeople > 0 && spots <= maxPeople * 0.3),
    };
};

const makeRequest = (row) => {
    const statusNames = {
        pending_quote: "Pending Quote",
        quote_sent: "Quote Sent",
        confirmed: "Confirmed",
        archived: "Archived",
    };

    return {
        rkey: row.id,
        id: row.request_code,
        name: row.customer_name,
        travelers: row.travelers_count,
        regions: row.destinations_csv,
        dates: `${showDate(row.start_text)} – ${showDate(row.end_text)}`,
        tierShort: row.hotel_tier,
        status: statusNames[row.status],
    };
};

const makeQuery = (row) => ({
    qkey: row.id,
    id: row.query_code,
    name: row.sender_name,
    category: row.issue_category,
    color: row.issue_category.toLowerCase() === "quote request" ? "orange" : "green",
    preview: row.message_body.slice(0, 70),
    time: new Date(row.created_at).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" }),
    status: row.status === "open" ? "Open" : "Replied",
});

const Dashboard = () => {
    const navigate = useNavigate();
    const [data, setData] = useState(null); // null = still loading
    const [message, setMessage] = useState("Loading dashboard...");

    useEffect(() => {
        window.scrollTo(0, 0);

        const getData = async (path) => {
            const response = await fetch(`${API}/${path}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
            });

            if (response.status === 401) {
                localStorage.removeItem("adminToken");
                navigate("/");
            }

            const result = await response.json();
            if (!response.ok) throw new Error(result.message);
            return result;
        };

        const loadDashboard = async () => {
            try {
                const tours = await getData("tours");
                const requests = await getData("custom-requests");
                const queries = await getData("queries");

                setData({
                    tours: tours.data.filter((row) => row.is_active).map(makeTour),
                    requests: [...requests.requests].sort(newestFirst).map(makeRequest),
                    queries: [...queries.data].sort(newestFirst).map(makeQuery),
                });
            } catch (error) {
                setMessage(error.message);
            }
        };

        loadDashboard();
    }, [navigate]);

    return (
        <AdminLayout>
            <DashboardHeader />

            {data ? (
                <>
                    <DashboardStats tours={data.tours} requests={data.requests} queries={data.queries} />
                    <DashboardTours tours={data.tours} requests={data.requests} />
                    <DashboardQueries queries={data.queries} requests={data.requests} />
                </>
            ) : (
                <p>{message}</p>
            )}
        </AdminLayout>
    );
};

export default Dashboard;