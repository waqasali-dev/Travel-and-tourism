import React from "react";
import "./offeredPlans.css";
// import { Link } from "react-router-dom";


const OfferedPlans = () => {

    const tours = [
        {
            key: 1,
            url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncDDM2DtdpIKNEzOdbHwVrRmWT8aj3W7Yxo3zk_k62U6sDr5p5VJHO6uG&s=10",
            tourName: 'Hunza Valley',
            tourLine: 'Islamabad ➞ Hunza ➞ Naran',
            tourDesc: 'Attabad lake boating, Altit fort heritage walk.',
            cost: '65,000'
        },
        {
            key: 1,
            url: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Shangrila_resort_skardu.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
            tourName: 'Skardu, Deosai & Shigar Heritage',
            tourLine: 'Islamabad → Skardu → Deosai Plains',
            tourDesc: 'Cold desert dunes, Sheosar Lake on the Deosai plateau, and boutique stays near Shigar Fort.',
            cost: '82,000'
        },
        {
            key: 1,
            url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb9_IupNADyP-Z9P2ZYWn59LuczT1-iKUjGw-8u28yjYlESwduusFkb_E&s=10",
            tourName: 'Fairy Meadows & Nanga Parbat',
            tourLine: 'Islamabad → Raikot → Fairy Meadows',
            tourDesc: 'Thrilling 4x4 jeep track from Raikot Bridge, pine-forest trek, and sunrise views of the Killer Mountain.',
            cost: '75,000'
        },


    ]

    return (
        <div className="tour-container">
            <div className="tour-wrapper">
                <div className="tour-header">
                    <p className="tour-discover">Most Booked Departures</p>
                    <div className="tour-header-flex">
                        <div>
                            <h1 className="head-l">Featured & Trending Tours</h1>
                            <p className="tour-p">Explore the most popular destinations loved by our travelers.</p>
                        </div>
                        <button className="btn-primary">Explore All Tours</button>
                    </div>
                </div>
                <div className="tours-cards">
                    {
                        tours.map((tour) => (
                            <div className="tour">
                                <div className="tour-img" style={{
                                    backgroundImage: ` url(${tour.url}) `,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}>
                                </div>
                                <div className="tour-det">
                                    <div className="tourdet-top">
                                        <h3 className="tourName">{tour.tourName}</h3>
                                        <p className="tourLine"> {tour.tourLine}</p>
                                        <p className="tourDesc"> {tour.tourDesc}</p>
                                    </div>
                                    <div className="tourdet-bottom">
                                        <div>
                                            <p className="tourStarting">starting from</p>
                                            <p className="tourMoney">PKR {tour.cost}</p>
                                        </div>
                                        <button className="tourBtn">View Tour</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>

        </div>
    );
}

export default OfferedPlans;
