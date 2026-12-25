import React, { useState } from "react";
import "./CustomerQueries.css";
import AdminLayout from "../AdminLayout";
import CustomerQueriesHeader from "./CustomerQueriesHeader";
import CustomerQueriesList from "./CustomerQueriesList";
import CustomerQueriesDetails from "./CustomerQueriesDetails";
import { useEffect } from "react";
import { queriesData } from "../adminData";


const filterNames = ["All", "General Inquiry", "Quote Request", "Feedback", "Other"];

const CustomerQueries = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const [queries, setQueries] = useState(queriesData);
    const [selectedId, setSelectedId] = useState(queriesData[0].id);
    const [filter, setFilter] = useState("All");

    const selected = queries.find((query) => query.id === selectedId);
    const openCount = queries.filter((query) => query.status === "Open").length;

    const filterTabs = filterNames.map((name) => {
        let count = queries.length;

        if (name !== "All") {
            count = queries.filter((query) => query.category === name).length;
        }

        return { fkey: name, name, count };
    });

    let visibleQueries = queries;

    if (filter !== "All") {
        visibleQueries = queries.filter((query) => query.category === filter);
    }

    const handleFilterChange = (name) => {
        setFilter(name);

        let list = queries;

        if (name !== "All") {
            list = queries.filter((query) => query.category === name);
        }

        const stillVisible = list.some((query) => query.id === selectedId);

        if (!stillVisible && list.length > 0) {
            setSelectedId(list[0].id);
        }
    };

    const handleStatusChange = (id, status) => {
        setQueries(
            queries.map((query) => {
                if (query.id === id) {
                    return { ...query, status };
                }

                return query;
            })
        );
    };

    const handleSend = (id, data) => {
        console.log("Reply sent for", id, data);

        setQueries(
            queries.map((query) => {
                if (query.id === id) {
                    return { ...query, status: "Replied", reply: data.reply };
                }

                return query;
            })
        );
    };

    return (
        <AdminLayout>
            <CustomerQueriesHeader
                openCount={openCount}
                canSend={selected.status === "Open"}
                filterTabs={filterTabs}
                filter={filter}
                onFilterChange={handleFilterChange}
            />

            <div className="cq-page-body">
                <CustomerQueriesList
                    queries={visibleQueries}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                />

                <CustomerQueriesDetails
                    key={selected.id}
                    query={selected}
                    onStatusChange={handleStatusChange}
                    onSend={handleSend}
                />
            </div>
        </AdminLayout>
    );
};

export default CustomerQueries;