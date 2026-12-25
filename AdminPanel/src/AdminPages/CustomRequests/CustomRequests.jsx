import React, { useState } from "react";
import "./CustomRequests.css";
import AdminLayout from "../AdminLayout";
import CustomRequestsHeader from "./CustomRequestsHeader";
import CustomRequestsList from "./CustomRequestsList";
import CustomRequestsDetails from "./CustomRequestsDetails";
import { useEffect } from "react";
import { requestsData } from "../adminData";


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