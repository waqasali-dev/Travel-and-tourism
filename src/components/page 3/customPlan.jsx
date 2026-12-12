import React from "react";
import Header from "../Header"; import Footer from "../Footer";
import "./customPlan.css"


const CustomPLan = () => {
    return (
        <div className="customPlanContainer">
            <Header />
            <div className="customPLan">
                <div className="customPlanHeader">
                    <h1 className="customMainHeading">Customize your plan</h1>
                    <p className="customPlanDescription">Send us your customized plan and we will send you the actual cost, manage all your bookings, and handle your travel for you.<br /> Select the locations you want to visit, and choose your dates.</p>
                </div>
                <hr color="#c7c7c7" />
                <div className="customizePlanPanel">
                    <p>1. Selct Locations Offered</p>
                    <div className="customPlanCities">
                        <div className="customPlanCity">
                            <div className="cityCheckBoxContainer">
                                <input type="checkbox" className="checkBox" />
                            </div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default CustomPLan;