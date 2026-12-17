import React from "react";
import "./CustomForm.css"

const CustomForm = () => {
    // const [selectedDestination, setSelectedDestination] = useState(null);

    const destinations = [
        {
            key: 1,
            value: "hunza",
            label: "Hunza"
        },
        {
            key: 2,
            value: "skardu",
            label: "Skardu"
        },
        {
            key: 3,
            value: "swat",
            label: "Swat"
        },
        {
            key: 4,
            value: "naran-kaghan",
            label: "Naran Kaghan"
        }
    ]

    return (
        <section className="custom-form-container">
            <div className="custom-form-inner">
                <div className="basic-detail-section">
                    <div className="custom-heading">
                        <div className="custom-heading-icon">
                            <p>1</p>
                        </div>
                        <div className="custom-heading-content">
                            <h2 className="custom-heading-title">TRIP BASICS</h2>
                            <p className="custom-heading-desc">Select all regions you want to include and thier tentative dates</p>
                        </div>
                    </div>
                    <div className="prefered-destination">
                        <p className="prefered-destination-title">prefered destinations</p>
                        <div className="destination-options">
                            {
                                destinations.map(destination => (
                                    <div key={destination.value} className="destination-option" >
                                        <input key={destination.key} className="destination-option-input"
                                            type="checkbox"
                                            value={destination.value}
                                        />
                                        <p className="destination-option-label">{destination.label}</p>
                                    </div>
                                ))
                            }
                        </div>

                    </div>
                    <div className="">

                    </div>
                </div>
                <div className="transport-section">

                </div>
                <div className="contact-section">

                </div>

            </div>

        </section>
    );
};

export default CustomForm;