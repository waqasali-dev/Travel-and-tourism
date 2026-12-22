import React from "react";
import "./AboutMoments.css";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import { Link } from "react-router-dom";


const AboutMoments = () => {
    const moments = [
        {
            mkey: 1,
            mImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEiFRWjHSpK6YPsQKMxVTHZvkM_332FqWKZ2QLM-gi6pqXWcx8v-NmY0NO&s=10",
            mName: "Ayesha K.",
            mLetter: "A",
            mColor: "#c0451a",
            mTour: "Hunza & Khunjerab",
            mTall: true,
            mVideo: true,
        },
        {
            mkey: 2,
            mImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMwjqjBZrN5_hq4jcR-Eo7LM9sijrDiOrbmZQS5KhlauNg8w3YmtqQE5qM&s=10",
            mName: "Hamza T.",
            mLetter: "H",
            mColor: "#0d4a35",
            mTour: "Attabad & Gojal Loop",
            mTall: false,
            mVideo: false,
        },
        {
            mkey: 3,
            mImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeoCf0Kfer_Om1ZVctoM7DKB5qEO_2EqKskzx3ERJtUryf4DBtDTuPmqw&s=10",
            mName: "Mariam H.",
            mLetter: "M",
            mColor: "#1f6fb2",
            mTour: "Fairy Meadows Trek",
            mTall: false,
            mVideo: false,
        },
        {
            mkey: 4,
            mImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaLjXFaLu9hRt3ux9yHDZPNlX6Nu8fF8MCfPIpc48NecHhEy6fppoJHfNz&s=10",
            mName: "Zainab R.",
            mLetter: "Z",
            mColor: "#c0451a",
            mTour: "Karakoram Highlights",
            mTall: true,
            mVideo: true,
        },
        {
            mkey: 5,
            mImage: "https://cf.bstatic.com/xdata/images/city/500x600/1008571.jpg?k=cf092786dbba1640baec0e2c85944dfca5bcfd0f6184f60c55c0f56d880e44e4&o=",
            mName: "Bilal S.",
            mLetter: "B",
            mColor: "#1f6fb2",
            mTour: "Skardu & Deosai",
            mTall: false,
            mVideo: false,
        },
        {
            mkey: 6,
            mImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeotaRZiC1GP5i7Q0hoBdAe07ndqUbS9HKvmbi-wN9G4rxUd2VSe1ZR_O6&s=10",
            mName: "Usman F.",
            mLetter: "U",
            mColor: "#c0451a",
            mTour: "Swat & Kalam Valley",
            mTall: false,
            mVideo: false,
        },
    ];

    return (
        <section className="about-moments-section">
            <div className="about-moments-header">
                <div className="about-moments-header-left">
                    <span className="about-moments-label">FROM THE TRAIL</span>
                    <h2 className="about-moments-title">Travel Moments Across the North</h2>
                    <p className="about-moments-description">
                        Real clips and snapshots shared by Tour &amp; Rides travelers along
                        the Karakoram Highway, Skardu, and Swat.
                    </p>
                </div>
                <Link to="/tour-details" style={{ textDecoration: "none" }}>

                    <button className="about-moments-button">
                        <CameraAltOutlinedIcon />
                        <span>Explore All Tours</span>
                    </button>
                </Link>
            </div>

            <div className="about-moments-grid">
                {moments.map((item) => (
                    <div
                        className={`about-moments-card ${item.mTall ? "about-moments-tall" : ""}`} key={item.mkey}
                    >
                        <img className="about-moments-image" src={item.mImage} alt={item.mTour} />
                        <div className="about-moments-shade" />

                        <div className="about-moments-user">
                            <span className="about-moments-avatar" style={{ color: item.mColor }}>
                                {item.mLetter}
                            </span>
                            <span className="about-moments-name">{item.mName}</span>
                        </div>

                        {/* {item.mVideo && (
                            <div className="about-moments-play">
                                <PlayArrowIcon />
                            </div>
                        )} */}

                        <div className="about-moments-tour">
                            <span>{item.mTour}</span>
                            <ArrowForwardIcon />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AboutMoments;