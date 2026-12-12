import React from "react";
import './Choose.css';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';
import HotelIcon from '@mui/icons-material/Hotel';
import StickyNote2Icon from '@mui/icons-material/StickyNote2';
import AltRouteIcon from '@mui/icons-material/AltRoute';

const Choose = () => {
    return (
        <div className="ch-container">
            <div className="ch-wrapper">
                <div className="ch-header">
                    <p className="ch-discover">Why Choose Us</p>
                    <div className="ch-header-flex">
                        <div>
                            <h1 className="head-l">Why Travelers Choose Tours & Tides</h1>
                            <p className="loc-p">Every northern route is backed by our own Islamabad and Gilgit operations—no outsourced guesswork.</p>
                        </div>
                        <button className="btn-primary">Meet Our Ground Team</button>
                    </div>
                </div>
                <div className="ch-cards">
                    <div className="ch-card" >
                        <div className="ch-card-icon">
                            <DirectionsCarFilledIcon />
                        </div>
                        <h3>
                            In-House Fleet
                        </h3>
                        <p>
                            Late-model 4x4 Prados and coasters driven by licensed Gilgit-Baltistan locals who know every pass.
                        </p>
                    </div>
                    <div className="ch-card" >
                        <div className="ch-card-icon">
                            <HotelIcon />
                        </div>
                        <h3>
                            Handpicked Stays
                        </h3>
                        <p>
                            Comfortable hotels and carefully selected camps where you actually want to relax after a long day.
                        </p>
                    </div>
                    <div className="ch-card" >
                        <div className="ch-card-icon">
                            <StickyNote2Icon />
                        </div>
                        <h3>
                            Zero Hidden Charges
                        </h3>
                        <p>
                            What you see is what you pay. No last-minute surprises or surprise “service charges”.
                        </p>
                    </div>
                    <div className="ch-card" >
                        <div className="ch-card-icon">
                            <AltRouteIcon />
                        </div>
                        <h3>
                            Live Weather Rerouting
                        </h3>
                        <p>
                            Real-time updates mean roads are cleared or rerouted before you even leave—no dead ends or delays.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Choose;