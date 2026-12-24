import React from "react";
import AdminLayout from "../AdminLayout";
import ActiveToursHeader from "./ActiveToursHeader";
import ActiveToursStats from "./ActiveToursStats";
import ActiveToursList from "./ActiveToursList";

const ActiveTours = () => {
    return (
        <AdminLayout>
            <ActiveToursHeader />
            <ActiveToursStats />
            <ActiveToursList />
        </AdminLayout>
    );
};

export default ActiveTours;