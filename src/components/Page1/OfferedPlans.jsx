import React from "react";
import "./offeredPlans.css";
import { Link } from "react-router-dom";


const OfferedPlans = () => {

    let plans = [
        {
            id:1,
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1",
            planName: "Skardu Experience 2027",
            duration: "5 days",
            reviewStars: "4.5",
            price: "RS 5000"
        },
        {
            id:2,
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1",
            planName: "Skardu Experience 2027",
            duration: "5 days",
            reviewStars: "4.5",
            price: "RS 5000"
        }
    ]

    return (
        <div className="offeredplans">
            <h2 className="mainHeading">Planned Tours</h2>
            <p className="panelDescription">Small departures in groups. Planned by the company</p>
            <hr className="horizonRule" />
            <div className="plans">
                {
                    plans.map((plan) => (
                        <div className="plan" key={plan.id}>
                            <img src={plan.src} alt={plan.planName} className="planImage" />
                            <div className="durationTime">
                                <p className="planDurartion">{plan.duration} - date</p>
                                <p className="planPricing">{plan.price}</p>
                            </div>
                            <h3 className="planName">{plan.planName}</h3>
                            <p className="planInfo">Information about plan, We will write maybe two lines here</p>
                            <Link to="/tour-details" className="booking-btn">
                                View Tour →
                            </Link>
                           
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default OfferedPlans;
