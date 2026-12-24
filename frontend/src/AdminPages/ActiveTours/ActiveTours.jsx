import React from "react";
import AdminLayout from "../AdminLayout";
import ActiveToursHeader from "./ActiveToursHeader";
import ActiveToursStats from "./ActiveToursStats";
import ActiveToursList from "./ActiveToursList";
import { useEffect } from "react";


const ActiveTours = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <AdminLayout>
            <ActiveToursHeader />
            <ActiveToursStats />
            <ActiveToursList />
        </AdminLayout>
    );
};

export default ActiveTours;