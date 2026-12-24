import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import CustomHero from "./CustomHero"
import CustomForm from "./CustomForm"
import { useEffect } from "react";


const CustomizePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div>
            <Header />
            <CustomHero />
            <CustomForm />
            <Footer />
        </div>
    )
}

export default CustomizePage;