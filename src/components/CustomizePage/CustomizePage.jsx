import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import CustomHero from "./CustomHero"
import CustomForm from "./CustomForm"


const CustomizePage = () => {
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