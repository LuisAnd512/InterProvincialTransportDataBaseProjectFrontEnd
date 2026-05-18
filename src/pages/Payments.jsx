import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import StatusModal from "../components/StatusModal";

export default function Payments() {

    const {
        data,
        loading,
        createItem,
        updateItem,
        updateStatus,
    } = useCrud("/payments");

    const { data: tickets } = useCrud("/tickets");

    const [search, setSearch] = useState("");

    const [openForm, setOpenForm] = useState(false);

    const [editing, setEditing] = useState(null);

    const [statusTarget, setStatusTarget] = useState(null);

    const columns = [
        { key: "payment_id", label: "ID" },
        {
            key: "ticket",
            label: "Ticket",
            render: (item) =>
                `Seat ${item.ticket?.seat_number}`
        },
        { key: "amount", label: "Amount" },
        { key: "payment_method", label: "Method" },
        { key: "status", label: "Status" },
    ];

    const fields = [

        {
            name: "ticket_id",
            label: "Ticket",
            type: "select",
            options: tickets.map(ticket => ({
                value: ticket.ticket_id,
                label:
                    `Seat ${ticket.seat_number} - ` +
                    `Trip #${ticket.trip?.trip_id}`
            }))
        },

        {
            name: "amount",
            label: "Amount",
            type: "number",
        },

        {
            name: "payment_method",
            label: "Payment Method",
            type: "select",
            options: [
                {
                    value: "cash",
                    label: "Cash"
                },
                {
                    value: "credit_card",
                    label: "Credit Card"
                },
                {
                    value: "debit_card",
                    label: "Debit Card"
                },
                {
                    value: "transfer",
                    label: "Transfer"
                },
            ]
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
                    Payments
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
                        Add Payment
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
                            editing.payment_id,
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
                        ? "Edit Payment"
                        : "Create Payment"
                }
            />

            <StatusModal
                isOpen={!!statusTarget}
                onClose={() => setStatusTarget(null)}
                onSubmit={(status) => {

                    updateStatus(
                        statusTarget.payment_id,
                        status
                    );

                    setStatusTarget(null);
                }}
                currentStatus={statusTarget?.status}
                availableStatuses={[
                    "completed",
                    "failed",
                    "refunded",
                ]}
            />

        </div>
    );
}