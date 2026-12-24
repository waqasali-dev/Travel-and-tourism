import React from "react";
import "./AdminLayout.css";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ children }) => {
    return (
        <div className="admin-layout">
            <AdminSidebar />

            <main className="admin-layout-main">{children}</main>
        </div>
    );
};

export default AdminLayout;