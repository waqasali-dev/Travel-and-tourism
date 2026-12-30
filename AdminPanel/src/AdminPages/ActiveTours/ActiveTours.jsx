import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../AdminLayout";
import ActiveToursHeader from "./ActiveToursHeader";
import ActiveToursStats from "./ActiveToursStats";
import ActiveToursList from "./ActiveToursList";

const ActiveTours = () => {
    const navigate = useNavigate();
    const [tours, setTours] = useState([]); // all tours from the database
    const [message, setMessage] = useState("Loading tours...");

    // Scroll to the top when the page opens
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Get the tours when the page opens
    useEffect(() => {
        const loadTours = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/admin/tours", {
                    headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
                });

                // Token expired: go back to login
                if (response.status === 401) {
                    localStorage.removeItem("adminToken");
                    navigate("/");
                    return;
                }

                const result = await response.json();

                if (!response.ok) {
                    setMessage(result.message);
                    return;
                }

                setTours(result.data);
                setMessage("");
            } catch (error) {
                setMessage("Could not reach the server.");
            }
        };

        loadTours();
    }, [navigate]);

    return (
        <AdminLayout>
            <ActiveToursHeader count={tours.filter((tour) => tour.is_active).length} />
            {message && <p>{message}</p>}
            <ActiveToursStats tours={tours} />
            <ActiveToursList tours={tours} />
        </AdminLayout>
    );
};

export default ActiveTours;