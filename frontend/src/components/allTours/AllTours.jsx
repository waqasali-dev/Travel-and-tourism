import TourDetails from "./tourDetails";
import Header from "../Header";
import Footer from "../Footer";
import { useEffect } from "react";

const AllTours = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div>
            <Header />
            <TourDetails />
            <Footer />
        </div>
    )
}

export default AllTours;