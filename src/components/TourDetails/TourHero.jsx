import React from "react";
import "./TourHero.css";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import EventSeatIcon from "@mui/icons-material/EventSeat";

const TourHero = () => {
    const tour = {
        tLocation: "Hunza Valley, Gilgit-Baltistan",
        tRating: "4.9",
        tReviews: "128 verified reviews",
        tSpots: "Only 4 spots left",
        tTitle: "Hunza & Khunjerab Pass Explorer",
    };

    const photos = [
        { pkey: 1, pImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRPuXO0ea3FBl89DLML4TO6n-JkNkk5PL9jdB5X-OfAilJckQCAgvKaXg&s=10", pAlt: "Karakoram Highway through Hunza Valley" },
        { pkey: 2, pImage: "https://www.gowithguide.pk/images/tours/hunza-khunjerab-snow-peaks-hunza.webp", pAlt: "Attabad Lake with boats" },
        { pkey: 3, pImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfS3iSxh4Xcic1EYVTpLNX0qvrdhNUYm0xtvf_EQm-XKznsq8cvO8q2ZPc&s=10", pAlt: "Baltit Fort above the valley" },
        { pkey: 4, pImage: "https://www.gowithguide.pk/images/tours/khunjerab-pass-barren-mountain-landscape.webp", pAlt: "Autumn terraces in Hunza" },
    ];

    return (
        <section className="tour-hero-section">
            <div className="tour-hero-badges">
                <span className="tour-hero-badge tour-hero-badge-green">
                    <LocationOnIcon />
                    {tour.tLocation}
                </span>

                <span className="tour-hero-badge tour-hero-badge-orange">
                    <StarIcon />
                    {tour.tRating} ({tour.tReviews})
                </span>

                <span className="tour-hero-badge tour-hero-badge-outline">
                    <EventSeatIcon />
                    {tour.tSpots}
                </span>
            </div>

            <h1 className="tour-hero-title">{tour.tTitle}</h1>

            <div className="tour-hero-gallery">
                {photos.map((photo, index) => (
                    <img
                        key={photo.pkey}
                        src={photo.pImage}
                        alt={photo.pAlt}
                        className={`tour-hero-photo ${index === 0 ? "tour-hero-photo-main" : index === 1 ? "tour-hero-photo-wide" : ""}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default TourHero;