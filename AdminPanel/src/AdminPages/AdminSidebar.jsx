import React, { useState } from "react";
import { NavLink, Navigate } from "react-router-dom";
import "./AdminSidebar.css";

// import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const operationsLinks = [
    {
        nkey: 1,
        label: "Dashboard",
        to: "/dashboard",
        icon: <DashboardOutlinedIcon />,
    },
    {
        nkey: 2,
        label: "Active Tours",
        to: "/admin/active-tours",
        icon: <Inventory2OutlinedIcon />,
    },
    {
        nkey: 3,
        label: "Custom Requests",
        to: "/admin/custom-requests",
        icon: <DescriptionOutlinedIcon />,
    },
    {
        nkey: 4,
        label: "Queries",
        to: "/admin/customer-queries",
        icon: <ForumOutlinedIcon />,
    },
];
function handleLogOut() {
    // Navigate("/login");
}
const AdminSidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <>
            <div className="admin-sidebar-topbar">
                <button
                    type="button"
                    className="admin-sidebar-menu-button"
                    aria-label="Open menu"
                    onClick={() => setIsOpen(true)}
                >
                    <MenuIcon />
                </button>

                <span className="admin-sidebar-topbar-name">Tour &amp; Rides</span>
            </div>

            {isOpen && <div className="admin-sidebar-overlay" onClick={closeMenu} />}

            <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
                <div className="admin-sidebar-brand">
                    <span className="admin-sidebar-logo">
                        <img src="/logo192.png" alt="" className="companyLogo" />
                    </span>

                    <div>
                        <h2 className="admin-sidebar-name">Tour &amp; Rides</h2>
                        <p className="admin-sidebar-role">Admin Panel</p>
                    </div>

                    <button
                        type="button"
                        className="admin-sidebar-close-button"
                        aria-label="Close menu"
                        onClick={closeMenu}
                    >
                        <CloseIcon />
                    </button>
                </div>

                <nav className="admin-sidebar-nav">
                    <p className="admin-sidebar-label">Operations</p>

                    {operationsLinks.map((link) => (
                        <NavLink
                            key={link.nkey}
                            to={link.to}
                            end
                            className="admin-sidebar-link"
                            onClick={closeMenu}
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </NavLink>
                    ))}
                </nav>
                <button onClick={handleLogOut()} className="logout-button">
                    Log out
                </button>

                <div className="admin-sidebar-user">
                    <span className="admin-sidebar-avatar">IK</span>

                    <div>
                        <p className="admin-sidebar-user-name">Islamabad Ops Desk</p>
                        <p className="admin-sidebar-user-role">Tour Coordinator</p>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;