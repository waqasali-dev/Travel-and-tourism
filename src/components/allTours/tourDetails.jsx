import React from "react";
import "./tourDetails.css";


const TourDetails = () => {

    return (
        <div className="tour-container">
            <div className="tour-wrapper">
                <div className="tour-header">
                    <p className="tour-discover">Discover Top Valleys</p>
                    <div className="tour-header-flex">
                        <div>
                            <h1 className="head-t">Explore By Destination</h1>
                            <p className="tour-p">Choose a valley or a curated Rutes, seasonal windows and local stays</p>
                        </div>
                        <div className="tour-select">
                            <p className="tour-select-p">Sort by:</p>
                            <select name="tour-option" id="tour-option" className="tour-option">
                                <option value="popularity">
                                    Popularity
                                </option>
                                <option value="price">
                                    Price
                                </option>
                                <option value="duration">
                                    Duration
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <div className="filter-tour-container">
                <div className="filter-tour">
                    <div className="f-header">
                        <p className="f-p">Filter Tours</p>
                        <p className="f-btn">Reset All</p>
                    </div>
                    <div className="destination-f">
                        <h3>Destination</h3>
                        <div className="d-option">
                            <input type="radio" value="Hunza" />
                            <p>Hunza</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Naran" />
                            <p>Naran</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Kaghan" />
                            <p>Kaghan</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Kalash" />
                            <p>Kalash</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Swat" />
                            <p>Swat</p>
                        </div>
                    </div>
                    <div className="destination-f">
                        <h3>Duration</h3>
                        <div className="d-option">
                            <input type="radio" chacked="false" value="Any-duration" name="destination" id="destination" />
                            <p>Any Diration</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="1-3-Days" />
                            <p>1-3 Days</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="4-6-days" />
                            <p>4-6 Days</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="7+-days" />
                            <p>7+ Days</p>
                        </div>
                    </div>
                    <div className="destination-f">
                        <h3>Trip Style</h3>
                        <div className="d-option">
                            <input type="radio" value="Hunza" />
                            <p>Group tour</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Naran" />
                            <p>Honeymoon</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Kaghan" />
                            <p>Family tour</p>
                        </div>
                        <div className="d-option">
                            <input type="radio" value="Kalash" />
                            <p>Adventure tour</p>
                        </div>
                    </div>
                </div>
                <div className="tour-list">
                    <div className="tour-details-container">
                        <div className="tour-image-container"
                            style={{ backgroundImage: `url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncDDM2DtdpIKNEzOdbHwVrRmWT8aj3W7Yxo3zk_k62U6sDr5p5VJHO6uG&s=10")` }} >
                        </div>
                        <div className="tour-info-container">
                            <div className="tour-name-info">
                                <h1 className="tour-name">Hunza Valley</h1>
                                <p className="tour-rating">4.9 (23 reviews)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TourDetails;
