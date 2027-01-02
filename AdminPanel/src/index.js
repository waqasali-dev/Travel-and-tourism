import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ActiveTours from './AdminPages/ActiveTours/ActiveTours';
import CustomRequests from './AdminPages/CustomRequests/CustomRequests';
import CustomerQueries from './AdminPages/CustomerQueries/CustomerQueries';
import Dashboard from './AdminPages/Dashboard/Dashboard';
import AdminLogin from './AdminPages/AdminLogin';
import ProtectedRoute from './AdminPages/ProtectedRoute';
import ScrollToTop from "./ScrollToTop";

const root = ReactDOM.createRoot(document.getElementById('root'));

if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
}

root.render(
    <BrowserRouter>
        <ScrollToTop />
        <React.StrictMode>
            <Routes>
                <Route path='/' element={<AdminLogin />} />

                <Route element={<ProtectedRoute />}>
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/admin' element={<Navigate to="/admin/active-tours" />} />
                    <Route path='/admin/active-tours' element={<ActiveTours />} />
                    <Route path='/admin/custom-requests' element={<CustomRequests />} />
                    <Route path='/admin/customer-queries' element={<CustomerQueries />} />
                </Route>
            </Routes>
        </React.StrictMode>
    </BrowserRouter>
);