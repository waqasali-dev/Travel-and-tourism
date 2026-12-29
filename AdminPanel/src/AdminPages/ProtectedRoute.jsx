import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
    // The token is saved when the admin logs in
    const token = localStorage.getItem("adminToken");

    // No token: send them to the login page
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Has a token: show the page they asked for
    return <Outlet />;
};

export default ProtectedRoute;