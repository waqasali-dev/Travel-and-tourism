import React from "react";
import "./headfoot.css";

const Header = () => {
    // const [isActive, setIsActive] = useState({'home' : 'true', 'about' : 'false', 'destination' : 'false', 'tour': 'false', 'trips' : 'false'});
    return (
        <div>
            <header className='header newsreader-heading'>
                <div className="headerLogo">
                    <div className="logoSymbol">
                        T
                    </div>Tours & Tides
                </div>
                <ul className='headerList'>
                    <li>Home</li>
                    <li>About</li>
                    <li>Destinations</li>
                    <li>Tours</li>
                    <li>Custom Trips</li>
                </ul>
                <div className="headerBtn">
                    <button className="planTripBtn" >Plan my Trip</button>
                </div>
            </header>
        </div>
    )
}


export default Header