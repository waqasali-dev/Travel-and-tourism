import React from "react";
import AdminLayout from "../AdminLayout";
import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";
import DashboardTours from "./DashboardTours";
import DashboardQueries from "./DashboardQueries";

const Dashboard = () => {
    return (
        <AdminLayout>
            <DashboardHeader />
            <DashboardStats />
            <DashboardTours />
            <DashboardQueries />
        </AdminLayout>
    );
};

export default Dashboard;