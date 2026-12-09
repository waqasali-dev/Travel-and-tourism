import React from "react";

const Locations = () => {

    let plans = [
        {
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1",
            planName: "Skardu",
            reviewStars: "4.5",
            price: "RS 5000 "
        },
        {
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1",
            planName: "Skardu Experience 2027",
            reviewStars: "4.5",
            price: "RS 5000 "
        }
    ]

    return (
        <div className="offeredplans">
            <h2>Locations</h2>
            <div className="plans">
                {
                    plans.map((plan) => (
                        <div className="plan" key={plan.id}>
                            <img src={plan.src} alt={plan.planName} width="330" height="250" className="planImage" />
                            <h3>{plan.planName}</h3>
                            <div>
                                <p>{plan.reviewStars} ⭐   </p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );

}

export default Locations;