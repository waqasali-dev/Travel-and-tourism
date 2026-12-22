import React, { useState } from "react";
import "./ContactFaqs.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const ContactFaqs = () => {
    const [openFaq, setOpenFaq] = useState(1);

    const faqs = [
        {
            fkey: 1,
            fQuestion: "What is your payment and deposit policy?",
            fAnswer:
                "Confirm your booking with a 30% advance deposit via bank transfer or Raast. The remaining 70% is paid upon arrival in Islamabad before departure.",
        },
        {
            fkey: 2,
            fQuestion: "How do cancellations and rescheduling work?",
            fAnswer:
                "Free rescheduling is available up to 14 days before departure. Cancellations made within 14 days are subject to a partial deposit deduction.",
        },
        {
            fkey: 3,
            fQuestion: "What is your child pricing policy?",
            fAnswer:
                "Children under 5 travel free when sharing a room with parents. Children between 5 and 12 receive a discounted rate on all tours.",
        },
        {
            fkey: 4,
            fQuestion: "How do you ensure vehicle and mountain road safety?",
            fAnswer:
                "Every vehicle goes through a pre-trip mechanical check, and all drivers have at least five seasons of experience on the Karakoram Highway.",
        },
        {
            fkey: 5,
            fQuestion: "What should we pack for Hunza, Skardu, or Fairy Meadows?",
            fAnswer:
                "Pack layers, a windproof jacket, sturdy walking shoes, sunscreen, a power bank, and any personal medication. Nights above 3,000 meters get cold even in summer.",
        },
    ];

    const toggleFaq = (key) => {
        setOpenFaq(openFaq === key ? null : key);
    };

    return (
        <section className="contact-faqs-section">
            <h2 className="contact-faqs-title">Essential FAQs</h2>

            <div className="contact-faqs-list">
                {faqs.map((faq) => (
                    <div className="contact-faqs-item" key={faq.fkey}>
                        <button
                            type="button"
                            className="contact-faqs-question"
                            onClick={() => toggleFaq(faq.fkey)}
                        >
                            <span>{faq.fQuestion}</span>
                            {openFaq === faq.fkey ? (
                                <KeyboardArrowUpIcon />
                            ) : (
                                <KeyboardArrowDownIcon />
                            )}
                        </button>

                        {openFaq === faq.fkey && (
                            <p className="contact-faqs-answer">{faq.fAnswer}</p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ContactFaqs;