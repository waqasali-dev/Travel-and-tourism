import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import TourDetails from './components/page2/tourDetails';
import CustomPLan from './components/page 3/customPlan';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <BrowserRouter>
        <React.StrictMode>
            <Routes>
                <Route path='/' element={<App />} />
                {/* <Route path='/tour-details' element={<TourDetails />} /> */}
                <Route path='/custom-plan' element={<CustomPLan />} />
            </Routes>
        </React.StrictMode>
    </BrowserRouter>
);