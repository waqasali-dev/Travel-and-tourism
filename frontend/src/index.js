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
                <Route path='/' element={<App />} />
                <Route path='/tours' element={<AllTours />} />
                <Route path='/custom-trips' element={<CustomizePage />} />
                <Route path='/destinations' element={<Destinations />} />
                <Route path='/about' element={<About />} />
                <Route path='/tours/tour-detail' element={<TourDetails />} />
                <Route path='/contact' element={<Contact />} />

            </Routes>
        </React.StrictMode>
    </BrowserRouter>
);