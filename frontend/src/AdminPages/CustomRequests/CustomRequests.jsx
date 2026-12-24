import React, { useState } from "react";
import "./CustomRequests.css";
import AdminLayout from "../AdminLayout";
import CustomRequestsHeader from "./CustomRequestsHeader";
import CustomRequestsList from "./CustomRequestsList";
import CustomRequestsDetails from "./CustomRequestsDetails";
import { useEffect } from "react";

const requestsData = [
    {
        rkey: 1,
        id: "REQ-1042",
        name: "Tariq Mahmood",
        phone: "+92 301 555 0148",
        email: "tariq.m@example.com",
        status: "Pending Quote",
        travelers: 6,
        regions: "Hunza & Skardu",
        dates: "May 18 – May 25, 2027",
        tier: "Deluxe Lodges",
        tierShort: "Deluxe",
        notes: "Traveling with 2 senior citizens; prefer minimal trekking, 4x4 Prado transport, and ground-floor lodge rooms.",
        price: 82500,
        requestedStays: [
            {
                skey: 1,
                days: "Days 1 – 4 (4 Days)",
                title: "Hunza Valley (Karimabad & Attabad)",
                text: "Altit Fort heritage walk, Attabad Lake boating, and Passu Cones day trip.",
            },
            {
                skey: 2,
                days: "Days 5 – 8 (4 Days)",
                title: "Skardu & Deosai Plains",
                text: "Shangrila Resort ground-floor suites, Shigar Fort, and Upper Kachura Lake.",
            },
        ],
        itinerary: [
            {
                id: 1,
                from: 1,
                to: 4,
                title: "Hunza Valley (Karimabad & Attabad)",
                description: "Morning pickup in 2x Toyota Prado 4x4s, KKH drive to Karimabad, Altit Fort heritage walk, Attabad Lake boating, and Passu Cones day trip.",
                hotel: "Serena Hunza / Eagle's Nest (Ground-Floor Rooms)",
                meals: "Daily Breakfast & Dinner Included",
            },
            {
                id: 2,
                from: 5,
                to: 8,
                title: "Skardu & Deosai Plains",
                description: "Scenic drive to Skardu, Shangrila Resort ground-floor suites, unhurried Shigar Fort courtyard tour, Upper Kachura Lake, and Deosai Plains drive.",
                hotel: "Shangrila Resort (Ground-Floor Suites)",
                meals: "Daily Breakfast & Dinner Included",
            },
        ],
        inclusions: "Includes 2x private Toyota Prado 4x4s with senior mountain drivers, ground-floor deluxe rooms, daily breakfast & dinner, all tolls, and 24/7 Islamabad dispatch.",
    },
    {
        rkey: 2,
        id: "REQ-1041",
        name: "Zainab Ali",
        phone: "+92 321 555 0192",
        email: "zainab.ali@example.com",
        status: "Quote Sent",
        travelers: 4,
        regions: "Swat & Kalam",
        dates: "Jun 10 – Jun 14, 2027",
        tier: "Boutique Hotels",
        tierShort: "Boutique",
        notes: "Celebrating an anniversary; would like a quiet riverside stay and a private car.",
        price: 48000,
        requestedStays: [
            {
                skey: 1,
                days: "Days 1 – 2 (2 Days)",
                title: "Swat Valley (Mingora & Malam Jabba)",
                text: "Malam Jabba chairlift ride and a relaxed Mingora bazaar walk.",
            },
            {
                skey: 2,
                days: "Days 3 – 5 (3 Days)",
                title: "Kalam & Mahodand Lake",
                text: "Riverside boutique stay in Kalam and a jeep ride to Mahodand Lake.",
            },
        ],
        itinerary: [
            {
                id: 1,
                from: 1,
                to: 2,
                title: "Swat Valley (Mingora & Malam Jabba)",
                description: "Private car pickup from Islamabad, drive to Swat, Malam Jabba chairlift ride, and an evening walk in Mingora bazaar.",
                hotel: "Riverside Boutique Hotel, Mingora",
                meals: "Daily Breakfast & Dinner Included",
            },
            {
                id: 2,
                from: 3,
                to: 5,
                title: "Kalam & Mahodand Lake",
                description: "Scenic drive to Kalam, jeep ride to Mahodand Lake, quiet riverside evenings, and return to Islamabad on the last day.",
                hotel: "Kalam Riverside Boutique Lodge",
                meals: "Daily Breakfast & Dinner Included",
            },
        ],
        inclusions: "Includes a private car with driver, boutique hotel rooms, daily breakfast & dinner, jeep fare to Mahodand Lake, and 24/7 Islamabad dispatch.",
    },
    {
        rkey: 3,
        id: "REQ-1040",
        name: "Omar Farooq",
        phone: "+92 333 555 0176",
        email: "omar.farooq@example.com",
        status: "Pending Quote",
        travelers: 10,
        regions: "Fairy Meadows",
        dates: "Jul 02 – Jul 07, 2027",
        tier: "Mountain Cabins",
        tierShort: "Cabins",
        notes: "Group of friends; comfortable with trekking and want a night at Beyal Camp.",
        price: 56000,
        requestedStays: [
            {
                skey: 1,
                days: "Days 1 – 2 (2 Days)",
                title: "Raikot Bridge & Tato",
                text: "4x4 jeep ride up to Tato and the start of the trek.",
            },
            {
                skey: 2,
                days: "Days 3 – 6 (4 Days)",
                title: "Fairy Meadows & Beyal Camp",
                text: "Cabin stay at Fairy Meadows and a night at Beyal Camp.",
            },
        ],
        itinerary: [
            {
                id: 1,
                from: 1,
                to: 2,
                title: "Raikot Bridge & Tato",
                description: "Drive to Raikot Bridge, 4x4 jeep ride to Tato, and a guided trek to Fairy Meadows.",
                hotel: "Mountain Cabin, Fairy Meadows",
                meals: "Daily Breakfast & Dinner Included",
            },
            {
                id: 2,
                from: 3,
                to: 6,
                title: "Fairy Meadows & Beyal Camp",
                description: "Nanga Parbat viewpoint hikes, a night at Beyal Camp, and a relaxed trek back before the drive to Islamabad.",
                hotel: "Beyal Camp Cabins",
                meals: "Daily Breakfast & Dinner Included",
            },
        ],
        inclusions: "Includes 4x4 jeep transfers, porters, mountain cabin stays, daily breakfast & dinner, a trek guide, and 24/7 Islamabad dispatch.",
    },
];

const filterNames = ["All", "Pending Quote", "Quote Sent"];

const CustomRequests = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const [requests, setRequests] = useState(requestsData);
    const [selectedId, setSelectedId] = useState(requestsData[0].id);
    const [filter, setFilter] = useState("All");

    const selected = requests.find((request) => request.id === selectedId);
    const pendingCount = requests.filter((request) => request.status === "Pending Quote").length;

    const filterTabs = filterNames.map((name) => {
        let count = requests.length;

        if (name !== "All") {
            count = requests.filter((request) => request.status === name).length;
        }

        return { fkey: name, name, count };
    });

    let visibleRequests = requests;

    if (filter !== "All") {
        visibleRequests = requests.filter((request) => request.status === filter);
    }

    const handleFilterChange = (name) => {
        setFilter(name);

        let list = requests;

        if (name !== "All") {
            list = requests.filter((request) => request.status === name);
        }

        const stillVisible = list.some((request) => request.id === selectedId);

        if (!stillVisible && list.length > 0) {
            setSelectedId(list[0].id);
        }
    };

    const handleSend = (id, quote) => {
        console.log("Quote sent for", id, quote);

        setRequests(
            requests.map((request) => {
                if (request.id === id) {
                    return { ...request, status: "Quote Sent" };
                }

                return request;
            })
        );
    };

    return (
        <AdminLayout>
            <CustomRequestsHeader
                pendingCount={pendingCount}
                canSend={selected.status === "Pending Quote"}
                filterTabs={filterTabs}
                filter={filter}
                onFilterChange={handleFilterChange}
            />

            <div className="cr-page-body">
                <CustomRequestsList
                    requests={visibleRequests}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                />

                <CustomRequestsDetails
                    key={selected.id}
                    request={selected}
                    onSend={handleSend}
                />
            </div>
        </AdminLayout>
    );
};

export default CustomRequests;