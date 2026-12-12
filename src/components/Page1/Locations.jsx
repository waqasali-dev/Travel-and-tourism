import React from "react";
import "./locations.css";
// import { Link } from "react-router-dom";


const Locations = () => {

    const locations = [
        {
            lkey: 1,
            locUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncDDM2DtdpIKNEzOdbHwVrRmWT8aj3W7Yxo3zk_k62U6sDr5p5VJHO6uG&s=10",
            locName: "Hunza",
            locPlaces: "Attabad, Altit & Passu",
        },
        {
            lkey: 2,
            locUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Shangrila_resort_skardu.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
            locName: "Skardu",
            locPlaces: "Deosai and Kachura lakes",
        },
        {
            lkey: 3,
            locUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb9_IupNADyP-Z9P2ZYWn59LuczT1-iKUjGw-8u28yjYlESwduusFkb_E&s=10",
            locName: "Swat",
            locPlaces: "Malam Jabba & Kalam",
        },
        {
            lkey: 4,
            locUrl: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/de/45/a9/naran-is-a-small-town.jpg?w=600&h=-1&s=1",
            locName: "Naran",
            locPlaces: "Kaghan Valley",
        },
        {
            lkey: 5,
            locUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Nanga_Parbat_The_Killer_Mountain.jpg/3840px-Nanga_Parbat_The_Killer_Mountain.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
            locName: "Nanga Parbat",
            locPlaces: "Fairy Meadows",
        },
    ]

    return (
        <div className="locations-container">
            <div className="locations-wrapper">
                <div className="locations-header">
                    <p className="loc-discover">Discover Top Valleys</p>
                    <div className="loc-header-flex">
                        <div>
                            <h1 className="head-l">Explore By Destination</h1>
                            <p className="loc-p">Choose a valley or a curated Rutes, seasonal windows and local stays</p>
                        </div>
                        <button className="btn-primary">Discover All</button>
                    </div>
                </div>
                <div className="locations-cards">
                    <div className="location">
                        {locations.map((loc) => (
                            <div className="location-card" key={loc.lkey}>
                                <div className="location-img" style={{
                                    backgroundImage: `url(${loc.locUrl})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}>
                                    <div className="location-content">
                                        <h1 className="loc-h">{loc.locName}</h1>
                                        <p className="loc-p">{loc.locPlaces}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {/* <div className="location-img" style={{
                            backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncDDM2DtdpIKNEzOdbHwVrRmWT8aj3W7Yxo3zk_k62U6sDr5p5VJHO6uG&s=10')",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}>
                            <div className="location-content">
                                <h1 className="loc-h">Hunza</h1>
                                <p className="loc-p">Attabad, Altit & Passu</p>
                            </div>
                        </div> */}
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Locations;
