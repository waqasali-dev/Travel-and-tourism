import React from "react";
import "./AboutTestimonials.css";
import StarIcon from "@mui/icons-material/Star";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const stars = [1, 2, 3, 4, 5];

const featured = {
    tag: "Corporate Retreat • 18 Guests",
    quote:
        "“Our corporate team of 18 flew to Skardu and everything from airport pickup to Deosai 4x4s ran on clockwork. Zero hidden charges and seamless hotel check-ins.”",
    initials: "FM",
    name: "Faisal Mahmood",
    trip: "VP Operations, Lahore • Skardu & Deosai",
};

const reviews = [
    {
        tkey: 1,
        tag: "6-Day Hunza & Passu",
        color: "green",
        quote:
            "“As two women traveling solo, we felt completely looked after. Our guide Waseem made every stop from Karimabad to Khunjerab welcoming, unhurried, and safe.”",
        initials: "MK",
        name: "Mariam & Hira Khan",
        trip: "Karachi • Private Prado Departure",
    },
    {
        tkey: 2,
        tag: "7-Day Family Custom Trip",
        color: "orange",
        quote:
            "“Traveling with elderly parents meant we needed ground-floor rooms and shorter driving legs. Their Islamabad desk planned every stop around our pace.”",
        initials: "TJ",
        name: "Tariq & Sana Javed",
        trip: "Rawalpindi • Hunza & Naltar Family Tour",
    },
];

const AboutTestimonials = () => {
    return (
        <section className="about-testimonials">
            <div className="about-testimonials-top">
                <div>
                    <p className="about-testimonials-label">VERIFIED REVIEWS</p>
                    <h2 className="about-testimonials-title">
                        Featured Traveler Testimonials
                    </h2>
                    <p className="about-testimonials-subtitle">
                        Stories from corporate teams, families, and solo travelers who
                        explored Northern Pakistan with our ground crews.
                    </p>
                </div>

                <div className="about-testimonials-rating">
                    <div className="about-testimonials-stars">
                        {stars.map((star) => (
                            <StarIcon key={star} />
                        ))}
                    </div>
                    <strong>4.9</strong>
                    <span>500+ Verified Trips</span>
                </div>
            </div>

            <div className="about-testimonials-grid">
                <div className="about-testimonials-featured">
                    <div className="about-testimonials-featured-top">
                        <span className="about-testimonials-featured-tag">
                            {featured.tag}
                        </span>
                        <div className="about-testimonials-featured-stars">
                            {stars.map((star) => (
                                <StarIcon key={star} />
                            ))}
                        </div>
                    </div>

                    <div className="about-testimonials-featured-middle">
                        <FormatQuoteIcon className="about-testimonials-quote-icon" />
                        <p className="about-testimonials-featured-quote">
                            {featured.quote}
                        </p>
                    </div>

                    <div className="about-testimonials-person">
                        <div className="about-testimonials-featured-avatar">
                            {featured.initials}
                        </div>
                        <div>
                            <h4 className="about-testimonials-featured-name">
                                {featured.name}
                            </h4>
                            <p className="about-testimonials-featured-trip">
                                {featured.trip}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="about-testimonials-list">
                    {reviews.map((item) => (
                        <div
                            className={`about-testimonials-card about-testimonials-${item.color}`}
                            key={item.tkey}
                        >
                            <div className="about-testimonials-card-top">
                                <div className="about-testimonials-card-stars">
                                    {stars.map((star) => (
                                        <StarIcon key={star} />
                                    ))}
                                </div>
                                <span className="about-testimonials-card-tag">{item.tag}</span>
                            </div>

                            <p className="about-testimonials-card-quote">{item.quote}</p>

                            <div className="about-testimonials-card-bottom">
                                <div className="about-testimonials-person">
                                    <div className="about-testimonials-card-avatar">
                                        {item.initials}
                                    </div>
                                    <div>
                                        <h4 className="about-testimonials-card-name">{item.name}</h4>
                                        <p className="about-testimonials-card-trip">{item.trip}</p>
                                    </div>
                                </div>

                                <div className="about-testimonials-verified">
                                    <CheckCircleIcon fontSize="small" />
                                    <span>Verified</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutTestimonials;