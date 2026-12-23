import "./AboutGaurantee.css";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import WeekendOutlinedIcon from "@mui/icons-material/WeekendOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import VerifiedIcon from "@mui/icons-material/Verified";
import StarIcon from "@mui/icons-material/Star";

function AboutGaurantee() {
    const guarantees = [
        {
            icon: <ShieldOutlinedIcon fontSize="small" />,
            title: "Safety & Verified Vehicles",
            text: "Pre-trip mechanical checks, mountain-experienced drivers, first-aid kits, and real-time weather rerouting if a pass closes.",
            color: "green",
        },
        {
            icon: <WeekendOutlinedIcon fontSize="small" />,
            title: "Handpicked Hotels",
            text: "We partner directly with family-friendly lodges and heritage forts that guarantee hot water, clean linen, and backup heating.",
            color: "orange",
        },
        {
            icon: <ReceiptLongOutlinedIcon fontSize="small" />,
            title: "Transparent Pricing",
            text: "Every quote itemizes transport, fuel, hotels, and meals upfront. No surprise driver allowances or inflated jeep markups.",
            color: "green",
        },
    ];

    const licenses = [
        {
            icon: <VerifiedUserIcon fontSize="small" />,
            title: "DTS Licensed Tour Operator",
            detail: "License #ISB-4821 (Department of Tourist Services)",
        },
        {
            icon: <VerifiedIcon fontSize="small" />,
            title: "PTDC & GB Tourism Member",
            detail: "Gilgit-Baltistan & KP Operations Guild",
        },
    ];

    const testimonials = [
        {
            quote:
                "“Our corporate team of 18 flew to Skardu and everything from airport pickup to Deosai 4x4s ran on clockwork.”",
            name: "Faisal Mahmood",
            trip: "VP Operations, Lahore • Skardu Corporate Retreat",
        },
        {
            quote:
                "“As two women traveling solo, we felt completely looked after. Our guide Waseem made every stop welcoming and safe.”",
            name: "Mariam & Hira Khan",
            trip: "Karachi • 6-Day Hunza & Passu Tour",
        },
    ];

    return (
        <section className="guarantee">
            <div className="guarantee-top">
                <p className="small-label">OUR GUARANTEE</p>
                <h2 className="section-title">Why Travelers Trust Tour &amp; Rides</h2>
                <p className="section-subtitle">
                    Three operational standards we never compromise on.
                </p>

                <div className="cards">
                    {guarantees.map((item) => (
                        <div className={`card ${item.color}`} key={item.title}>
                            <div className="icon-circle">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="guarantee-bottom">
                <div className="licenses">
                    <h2 className="section-title">Licenses &amp; Registrations</h2>
                    <p className="section-subtitle">
                        Registered and audited under Pakistan's official tourism bodies for
                        domestic and international group operations.
                    </p>

                    {licenses.map((item) => (
                        <div className="license-card" key={item.title}>
                            <div className="license-icon">{item.icon}</div>
                            <div>
                                <h4>{item.title}</h4>
                                <code>{item.detail}</code>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="testimonials">
                    <h2 className="section-title">Featured Traveler Testimonials</h2>

                    <div className="testimonial-list">
                        {testimonials.map((item) => (
                            <div className="testimonial-card" key={item.name}>
                                <div className="stars">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <StarIcon key={star} />
                                    ))}
                                </div>
                                <p className="quote">{item.quote}</p>
                                <div className="person">
                                    <h4>{item.name}</h4>
                                    <p>{item.trip}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutGaurantee;