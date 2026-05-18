import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import StatusModal from "../components/StatusModal";

export default function ATrips() {


    const {
        data,
        loading,
        createItem,
        updateItem,
        updateStatus,
    } = useCrud("/trips");

    const { data: routes } = useCrud("/routes");

    const { data: buses } = useCrud("/buses");

    const { data: drivers } = useCrud("/drivers");


    const [search, setSearch] = useState("");

    const [openForm, setOpenForm] = useState(false);

    const [editing, setEditing] = useState(null);

    const [statusTarget, setStatusTarget] = useState(null);

    const columns = [
        { key: "trip_id", label: "ID" },

        {
            key: "route",
            label: "Route",
            render: (item) =>
                `Route #${item.route?.route_id}`
        },

        {
            key: "bus",
            label: "Bus",
            render: (item) =>
                item.bus?.license_plate
        },

        {
            key: "driver",
            label: "Driver",
            render: (item) =>
                item.driver?.full_name
        },

        { key: "departure_datetime", label: "Departure" },
        { key: "arrival_datetime", label: "Arrival" },
        { key: "status", label: "Status" },
    ];

    const fields = [
        {
            name: "route_id",
            label: "Route",
            type: "select",
            options: routes.map(route => ({
                value: route.route_id,
                label:
                    `${route.origin_terminal?.city} → ` +
                    `${route.destination_terminal?.city}`
            }))
        },

        {
            name: "bus_id",
            label: "Bus",
            type: "select",
            options: buses.map(bus => ({
                value: bus.bus_id,
                label: bus.license_plate
            }))
        },

        {
            name: "driver_id",
            label: "Driver",
            type: "select",
            options: drivers.map(driver => ({
                value: driver.driver_id,
                label: driver.full_name
            }))
        },

        {
            name: "departure_datetime",
            label: "Departure",
            type: "datetime-local",
        },

        {
            name: "arrival_datetime",
            label: "Arrival",
            type: "datetime-local",
        },
    ];



    const filteredData = useMemo(() => {

        return data.filter((item) =>
            JSON.stringify(item)
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [data, search]);

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div>

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Trips
                </h1>

                <div className="flex gap-3">

                    <SearchBar
                        value={search}
                        onChange={setSearch}
                    />

                    <button
                        onClick={() => {
                            setEditing(null);
                            setOpenForm(true);
                        }}
                        className="
                            bg-blue-600 text-white
                            px-4 py-2 rounded-xl
                        "
                    >
                        Add Trip
                    </button>

                </div>

            </div>

            <DataTable
                columns={columns}
                data={filteredData}
                onEdit={(item) => {
                    setEditing(item);
                    setOpenForm(true);
                }}
                onStatus={setStatusTarget}
            />

            <FormModal
                isOpen={openForm}
                onClose={() => setOpenForm(false)}
                onSubmit={(formData) => {

                    if (editing) {

                        updateItem(
                            editing.trip_id,
                            formData
                        );

                    } else {

                        createItem(formData);
                    }

                    setOpenForm(false);
                    setEditing(null);
                }}
                fields={fields}
                initialData={editing}
                title={
                    editing
                        ? "Edit Trip"
                        : "Create Trip"
                }
            />

            <StatusModal
                isOpen={!!statusTarget}
                onClose={() => setStatusTarget(null)}
                onSubmit={(status) => {

                    updateStatus(
                        statusTarget.trip_id,
                        status
                    );

                    setStatusTarget(null);
                }}
                currentStatus={statusTarget?.status}
                availableStatuses={[
                    "scheduled",
                    "in_progress",
                    "completed",
                    "cancelled",
                ]}
            />

        </div>
    );
}