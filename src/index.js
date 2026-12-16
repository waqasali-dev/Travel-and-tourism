import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CustomPLan from './components/page 3/customPlan';
import AllTours from './components/allTours/AllTours'
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <BrowserRouter>
        <React.StrictMode>
            <Routes>
                <Route path='/' element={<App />} />
                <Route path='/tour-details' element={<AllTours />} />
                <Route path='/custom-plan' element={<CustomPLan />} />
            </Routes>
        </React.StrictMode>
    </BrowserRouter>
);