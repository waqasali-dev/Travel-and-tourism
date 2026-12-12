import React from "react";
import "./heroSection.css";
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import StarBorderPurple500Icon from '@mui/icons-material/StarBorderPurple500';

function HeroSection() {

    return (
        <div>
            <div className="hero-container">
                <div className="hero-info-container">
                    <div className="hero-info">
                        <p className="info">2026 Departure Live . Instant seat confirmation.</p>
                        <h1 className="info-head">Where The Krakoram <br /> Meets Quite Hospitality</h1>
                        <p className="info-guide">Hand Crafted Mountain Journey From Islamabad to Hunza, Skardu, and Fairy <br /> Meadows with varified Local Guides and 24/7 Ground Support.</p>
                    </div>
                    <form className="search-container" onSubmit={(e) => e.preventDefault()}>
                        <div className="search-field">
                            <label htmlFor="SelectSites" className="search-label">Destination</label>
                            <div className="selectSiteContainer">
                                <select name="sites" id="SelectSites" className="selectSite">
                                    <option value="all">All Northern Regions</option>
                                    <option value="skardu">Skardu</option>
                                    <option value="hunza">Hunza</option>
                                    <option value="fairy-meadows">Fairy Meadows</option>
                                </select>
                            </div>
                        </div>

                        <div className="search-field">
                            <label htmlFor="SelectDuration" className="search-label">Month & Duration</label>
                            <div className="selectSiteContainer">
                                <select name="duration" id="SelectDuration" className="selectSite">
                                    <option value="any-4-7">Any Month • 4-7 Days</option>
                                    <option value="spring-4-7">Spring (Mar-May) • 4-7 Days</option>
                                    <option value="summer-5-8">Summer (Jun-Aug) • 5-8 Days</option>
                                    <option value="autumn-4-7">Autumn (Sep-Nov) • 4-7 Days</option>
                                </select>
                            </div>
                        </div>

                        <div className="search-field">
                            <label htmlFor="SelectTravelers" className="search-label">Travelers</label>
                            <div className="selectSiteContainer">
                                <select name="travelers" id="SelectTravelers" className="selectSite">
                                    <option value="2-private">2 Travelers (Private)</option>
                                    <option value="1-solo">1 Traveler (Solo)</option>
                                    <option value="3-4-group">3-4 Travelers (Group)</option>
                                    <option value="5-plus">5+ Travelers (Group)</option>
                                </select>
                            </div>
                        </div>

                        <div className="search-field">
                            <button type="submit" className="search-btn">Search Tours</button>
                        </div>

                    </form>


                </div>
            </div >
            <div className="reiew-strip-container">
                <div className="varrified-container">
                    <div className="varrified-tag">
                        <TaskAltIcon />
                    </div>
                    <div>
                        <p className="varrified-text">
                            Varified Local Guides.
                        </p>
                        <p className="varrified-text-desc">
                            varified local Drivers and 24/7 Support.
                        </p>
                    </div>
                </div>
                <div className="varrified-container">
                    <div className="varrified-tag">
                        <SupportAgentIcon />
                    </div>
                    <div>
                        <p className="varrified-text">
                            24/7 Ground Support.
                        </p>
                        <p className="varrified-text-desc">
                            Never alone on the road.
                        </p>
                    </div>
                </div>
                <div className="varrified-container">
                    <div className="varrified-tag">
                        <EventAvailableIcon />
                    </div>
                    <div>
                        <p className="varrified-text">
                            Flexible Rescheduling.
                        </p>
                        <p className="varrified-text-desc">
                            Changed your mind? We got you.
                        </p>
                    </div>
                </div>
                <div className="varrified-container">
                    <div className="varrified-tag">
                        <StarBorderPurple500Icon />
                    </div>
                    <div>
                        <p className="varrified-text">
                            Customer Reviews.
                        </p>
                        <p className="varrified-text-desc">
                            4.8 rating from 500+ Travelers.
                        </p>
                    </div>
                </div>
            </div>
        </div>


    )
}

export default HeroSection;