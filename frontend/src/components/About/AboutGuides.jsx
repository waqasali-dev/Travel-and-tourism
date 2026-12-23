import React from "react";
import "./AboutGuides.css";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";


const AboutGuides = () => {
    const guides = [
        {
            gkey: 1,
            gImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoYgJYVEEyG0jChrOPFQg9QwyhanFFBcNv2o9-tTqCJ_Bc1fOOd3fGIY6u&s=10",
            gTag: "Route Advisory",
            gColor: "green",
            gReadTime: "5 min read",
            gDate: "May 2026",
            gTitle: "When Does Babusar Pass Actually Open? A Month-by-Month Guide",
            gText:
                "How snow-clearing schedules affect Islamabad-to-Hunza drive times and when to switch to the Besham route.",
            gAuthor: "Waseem Baig",
            gLink: "Read Guide",
        },
        {
            gkey: 2,
            gImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaPtY8nMPPPWC8tQ0Avb0YXA9UmWeOe6HR6YELUF2nXh-JpMBkwO2J14Y&s=10",
            gTag: "Packing Guide",
            gColor: "orange",
            gReadTime: "4 min read",
            gDate: "April 2026",
            gTitle: "Packing for High-Altitude Nights: Hunza, Deosai & Khunjerab",
            gText:
                "Why sunny 22°C afternoons in Karimabad still call for a windproof fleece once you cross 4,000 meters.",
            gAuthor: "Sanaullah Khan",
            gLink: "Read Guide",
        },
        {
            gkey: 3,
            gImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0x8fpk3rOb1l9dfrxnQ0_3uWyDrMX6cp4oi8OiVmDZ3OPy4cZKYuVjCcv&s=10",
            gTag: "Local Culture",
            gColor: "green",
            gReadTime: "6 min read",
            gDate: "March 2026",
            gTitle: "Tea Houses & Apricot Orchards: 48 Hours in Upper Gojal",
            gText:
                "Slowing down between Gulmit, Passu, and Borit Lake with the local families who host our small-group tours.",
            gAuthor: "Mehreen Karim",
            gLink: "Read Story",
        },
    ];

    return (
        <section className="about-guides-section">
            <div className="about-guides-header">
                <div className="about-guides-header-left">
                    <span className="about-guides-label">FIELD JOURNAL &amp; TRAVEL NOTES</span>
                    <h2 className="about-guides-title">Stories &amp; Route Guides from the North</h2>
                    <p className="about-guides-description">
                        Practical packing notes, seasonal pass openings, and local stories
                        written by our Islamabad and Karimabad guides.
                    </p>
                </div>

                <button className="about-guides-button">
                    <span>Ask Our Route Desk</span>
                    <ArrowForwardIcon />
                </button>
            </div>

            <div className="about-guides-grid">
                {guides.map((guide) => (
                    <div className="about-guides-card" key={guide.gkey}>
                        <div className="about-guides-image-box">
                            <img className="about-guides-image" src={guide.gImage} alt={guide.gTitle} />
                            <span className={`about-guides-tag about-guides-tag-${guide.gColor}`}>
                                {guide.gTag}
                            </span>
                        </div>

                        <div className="about-guides-body">
                            <p className="about-guides-meta">
                                {guide.gReadTime} • {guide.gDate}
                            </p>
                            <h3 className="about-guides-card-title">{guide.gTitle}</h3>
                            <p className="about-guides-card-text">{guide.gText}</p>
                        </div>

                        <div className="about-guides-footer">
                            <span className="about-guides-author">By {guide.gAuthor}</span>
                            <a className="about-guides-link" href="#">
                                <span>{guide.gLink}</span>
                                <ArrowForwardIcon />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AboutGuides;