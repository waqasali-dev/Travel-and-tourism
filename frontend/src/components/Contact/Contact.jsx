import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import ContactHero from "./ContactHero";
import ContactForm from "./ContactForm";
import ContactFaqs from "./ContactFaqs";


const Contact = () => {
    return (
        <section className="contact-section">
            <Header />
            <ContactHero />
            <ContactForm />
            <ContactFaqs />
            <Footer />

        </section>
    );
};

export default Contact;