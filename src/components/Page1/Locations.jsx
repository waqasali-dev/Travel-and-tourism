import React from "react";
import "./locations.css";


const Locations = () => {

    let locations = [
        {
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1",
            planName: "Skardu Experience 2027",
            location: "Muree",
            reviewStars: "4.5",
            price: "RS 5000"
        },
        {
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1",
            planName: "Skardu Experience 2027",
            location: "Skardu",
            reviewStars: "4.5",
            price: "RS 5000"
        }
    ]

    return (
        <div className="offeredplans">
            <div className="cstom-header">
                <div>
                    <h2 className="mainHeading">Locations Offered</h2>
                    <p className="panelDescription">Locations that you can explore. Create your plan and we will send you the pricing.</p>
                </div>
                <button className="customLocationBtn">Customize your plan</button>
            </div>

            <hr className="horizonRule" />
            <div className="plans">
                {
                    locations.map((plan) => (
                        <div className="plan" key={plan.id}>
                            <img src={plan.src} alt={plan.planName} className="planImage" />
                            <div className="durationTime">
                                <p className="planDurartion">{plan.location}</p>
                            </div>
                            <h3 className="planName">{plan.planName}</h3>
                            <p className="planInfo">Information about location, We will write may be two lines here</p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default Locations;
