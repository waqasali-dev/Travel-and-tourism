import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./tourDetails.css"



const TourDetails = () => {

    const [numberOfTravelers, setNumberOfTravelers] = useState(2)
    const tourPlan = [
        {
            planId: 1,
            numberOfDays: 3,
            city: 'Muree',
            hotelName: 'Fiora Hotel',
            planDesc: 'Two night stay, local sight-seeing and enjoy the cold weather',
        },
        {
            planId: 2,
            numberOfDays: 3,
            city: 'Muree',
            hotelName: 'Fiora Hotel',
            planDesc: 'Two night stay, local sight-seeing and enjoy the cold weather',
        },
        {
            planId: 1,
            numberOfDays: 3,
            city: 'Muree',
            hotelName: 'Fiora Hotel',
            planDesc: 'Two night stay, local sight-seeing and enjoy the cold weather',
        },
        {
            planId: 2,
            numberOfDays: 3,
            city: 'Muree',
            hotelName: 'Fiora Hotel',
            planDesc: 'Two night stay, local sight-seeing and enjoy the cold weather',
        }
    ]

    const tourDetails = {
        price: 3500,
        spotsLeft: 4
    }

    return (
        <div className="tourDetailsContainer">
            <header className='header newsreader-heading'>
                <div className="headerLogo">
                    <div className="logoSymbol">
                        T
                    </div>Tours & Tides</div>
                <ul className='headerList'>
                    <li >Planned Tours</li>
                </ul>
            </header>
            <div className="tourDetails">
                <div>
                    <Link to="/" className="backbtn"><p>← Home</p> </Link>
                </div>
                <div className="detailsContainer">
                    <div className="details">
                        <div className="tourImgContainer">
                            <img className="tourImg" src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/16/cf/24/caption.jpg?w=500&h=500&s=1" alt="" />
                        </div>
                        <h1 className="tourName">Skardu | name of destination/Tour place</h1>
                        <p className="tourDescription">simple text describing the journey and wxagerating a little bit about it because it's maketing trick and works well.</p>
                        <hr color="#a1a1a1" />
                        <div className="tourInfo">
                            <div className="infoBlock">
                                <p className="infoType">Duration</p>
                                <p>add durayion here</p>
                            </div>
                            <div className="infoBlock">
                                <p className="infoType">Group Size</p>
                                <p>add group size here</p>
                            </div>
                            <div className="infoBlock">
                                <p className="infoType">Accomodation</p>
                                <p> add accomodation style here</p>
                            </div>
                        </div>
                        <hr color="#a1a1a1" />
                        <div className="tourIntro">
                            <div className="daybydayContainer">
                                <h1 className="daybyday"> Day-by-Day Plan</h1>
                                <p></p>
                            </div>
                            {tourPlan.map((tourPlan) => (
                                <div className="daysPlan">
                                    <div className="daysPlanItems">
                                        <p className="daysLoc">{tourPlan.numberOfDays} Days . {tourPlan.city}</p>
                                        <p className="hotelName">{tourPlan.hotelName}</p>
                                    </div>
                                    <p className="daysDesc">{tourPlan.planDesc}</p>
                                </div>
                            ))}

                        </div>
                        <div className="disclaimers">
                            <div className="Included">
                                <h2>Includes</h2>
                                <ul className="includedList">
                                    <li>Travel and Luggage Forwrding</li>
                                    <li>Daily Breakfast and Dinner</li>
                                    <li>Dedicated Cultural Guider</li>
                                </ul>

                            </div>
                            <div className="notIncluded">
                                <h2>Not included</h2>
                                <ul className="includedList">
                                    <li>Lunches and Personal Dinning</li>
                                    <li>Insurances</li>
                                </ul>
                            </div>
                        </div>

                    </div>
                    <div className="priceDetailsContainer">
                        <form className="priceDetails">
                            <div>
                                <p> Upfront Fee</p>
                                <div>
                                    <p><price className="price">{tourDetails.price}</price> per person</p>
                                </div>
                            </div>
                            <hr color="#989898" />
                            <p className="departureDate">
                                Departure Date: Date
                                <spots className="spotsLeft">
                                    ({tourDetails.spotsLeft} spots left)
                                </spots>
                            </p>
                            <div className="travelersContainer">
                                <p>Travelers </p>
                                <div className=" numberOfTravelers">
                                    <button className="travelersBtn" onClick={() => setNumberOfTravelers(numberOfTravelers > 0 ? numberOfTravelers - 1 : numberOfTravelers)}> - </button>
                                    <p className="selectedTravelers">{numberOfTravelers}</p>
                                    <button className="travelersBtn" onClick={() => setNumberOfTravelers(numberOfTravelers + 1)}> + </button>
                                </div>
                            </div>
                            <div>
                                <p className="travelerNameTag">Lead Traveler Name:</p>
                                <input type="text" className="travelerName" placeholder="Name" required />
                            </div>
                            <div>
                                <p className="travelerEmailTag">Email Adress:</p>
                                <input type="email" className="travelerEmail" placeholder="Email" required />
                            </div>
                            <div className="totalAmountContainer">
                                <p className="totalUpfront">Total Upfront</p>
                                <p className="upfrontAmount">{tourDetails.price * numberOfTravelers}</p>
                            </div>
                            <button className="feeSubmissionButton">Pay {tourDetails.price * numberOfTravelers}</button>
                        </form>
                    </div>
                </div>
            </div>
            <footer className="footer">
                <div>
                    <p>Tours & Tides</p>
                    <p>Copyright © 2026 Tours & Tides</p>
                </div>
                <ul className='footerlist'>
                    <li>Planned Tours</li>
                    <li>Locations</li>
                    <li>Custom Plans</li>
                </ul>
            </footer>
        </div>
    )
}


export default TourDetails;