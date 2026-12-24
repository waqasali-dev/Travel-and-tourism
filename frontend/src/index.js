import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CustomizePage from './components/CustomizePage/CustomizePage';
import AllTours from './components/allTours/AllTours'
import Destinations from './components/DestinationsPage/Destinations';
import About from './components/About/About';
import TourDetails from './components/TourDetails/TourDetails';
import Contact from './components/Contact/Contact';
import ActiveTours from './AdminPages/ActiveTours/ActiveTours';
import AdminLayout from './AdminPages/AdminLayout';
import CustomRequests from './AdminPages/CustomRequests/CustomRequests';
import CustomerQueries from './AdminPages/CustomerQueries/CustomerQueries';



const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <BrowserRouter>
        <React.StrictMode>
            <Routes>
                <Route path='/' element={<App />} />
                <Route path='/tours' element={<AllTours />} />
                <Route path='/custom-trips' element={<CustomizePage />} />
                <Route path='/destinations' element={<Destinations />} />
                <Route path='/about' element={<About />} />
                <Route path='/tours/tour-detail' element={<TourDetails />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/admin' element={<AdminLayout />} />
                <Route path='/admin/active-tours' element={<ActiveTours />} />
                <Route path='/admin/custom-requests' element={<CustomRequests />} />
                <Route path='/admin/customer-queries' element={<CustomerQueries />} />

            </Routes>
        </React.StrictMode>
    </BrowserRouter>
);