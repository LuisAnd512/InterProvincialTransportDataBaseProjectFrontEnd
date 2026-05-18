import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import StatusModal from "../components/StatusModal";

export default function Tickets() {

    const {
        data,
        loading,
        createItem,
        updateItem,
        updateStatus,
    } = useCrud("/tickets");

    const { data: trips } = useCrud("/trips");

    const { data: passengers } = useCrud("/passengers");

    const [search, setSearch] = useState("");

    const [openForm, setOpenForm] = useState(false);

    const [editing, setEditing] = useState(null);

    const [statusTarget, setStatusTarget] = useState(null);

    const columns = [
        { key: "ticket_id", label: "ID" },

        {
            key: "trip",
            label: "Trip",
            render: (item) =>
                `Trip #${item.trip?.trip_id}`
        },

        {
            key: "passenger",
            label: "Passenger",
            render: (item) =>
                item.passenger?.full_name
        },

        { key: "seat_number", label: "Seat" },
        { key: "price", label: "Price" },
        { key: "status", label: "Status" },
    ];

    const fields = [

        {
            name: "trip_id",
            label: "Trip",
            type: "select",
            options: trips.map(trip => ({
                value: trip.trip_id,
                label:
                    `Trip #${trip.trip_id} - ` +
                    `${trip.status}`
            }))
        },

        {
            name: "passenger_id",
            label: "Passenger",
            type: "select",
            options: passengers.map(passenger => ({
                value: passenger.passenger_id,
                label: passenger.full_name
            }))
        },

        {
            name: "seat_number",
            label: "Seat Number",
        },

        {
            name: "price",
            label: "Price",
            type: "number",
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
                    Tickets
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
                        Add Ticket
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
                            editing.ticket_id,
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
                        ? "Edit Ticket"
                        : "Create Ticket"
                }
            />

            <StatusModal
                isOpen={!!statusTarget}
                onClose={() => setStatusTarget(null)}
                onSubmit={(status) => {

                    updateStatus(
                        statusTarget.ticket_id,
                        status
                    );

                    setStatusTarget(null);
                }}
                currentStatus={statusTarget?.status}
                availableStatuses={[
                    "booked",
                    "used",
                    "cancelled",
                ]}
            />

        </div>
    );
}