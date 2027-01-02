import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import TourPage from "./TourPage";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const TourDetails = () => {
    const [searchParams] = useSearchParams();
    const slug = searchParams.get("tour");

    const [tour, setTour] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    useEffect(() => {
        if (!slug) {
            setTour(null);
            setError("No tour specified. Please choose a tour from the tours page.");
            setLoading(false);
            return;
        }

        let cancelled = false;
        setLoading(true);
        setError("");
        setTour(null);

        const loadTour = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/tours/${encodeURIComponent(slug)}`
                );
                if (response.status === 404) {
                    throw new Error("Tour not found.");
                }
                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`);
                }
                const result = await response.json();
                if (!cancelled) setTour(result.data);
            } catch (err) {
                console.error(err);
                if (!cancelled) setError(err.message || "Could not load this tour.");
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadTour();
        return () => { cancelled = true; };
    }, [slug]);

    return (
        <div>
            <Header />
            {loading && (
                <section className="tour-page-section" style={{ padding: "60px 20px", textAlign: "center" }}>
                    Loading tour...
                </section>
            )}
            {!loading && error && (
                <section className="tour-page-section" style={{ padding: "60px 20px", textAlign: "center" }}>
                    <p>{error}</p>
                    <Link to="/tours" style={{ display: "inline-block", marginTop: "16px" }}>
                        Back to all tours
                    </Link>
                </section>
            )}
            {!loading && !error && tour && <TourPage tour={tour} />}
            <Footer />
        </div>
    );
};

export default TourDetails;