import React from "react";
import "./Custom.css";


const Custom = () => {


    return (
        <div className="cus-container">
            <div className="cus-wrapper">
                <div className="cus-header">
                    <p className="cus-discover">Discover Top Valleys</p>
                    <div className="cus-header-flex">
                        <div>
                            <h1 className="head-c">Explore By Destination</h1>
                            <p className="cus-p">Choose a valley or a curated Rutes, seasonal windows and local stays</p>
                        </div>
                        <button className="btn-custom">Custom Trip</button>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Custom;
