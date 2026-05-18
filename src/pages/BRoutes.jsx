import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import ConfirmDialog from "../components/ConfirmDialog";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";

export default function RoutesPage() {

    const {
        data,
        loading,
        createItem,
        updateItem,
        deleteItem,
    } = useCrud("/routes");

    const { data: terminals } = useCrud("/terminals");

    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const columns = [
        { key: "route_id", label: "ID" },

        {
            key: "origin_terminal",
            label: "Origin",
            render: (item) =>
                item.origin_terminal?.city
        },

        {
            key: "destination_terminal",
            label: "Destination",
            render: (item) =>
                item.destination_terminal?.city
        },
        { key: "distance_km", label: "Distance" },
        { key: "estimated_duration_min", label: "Duration" },
        { key: "base_price", label: "Price" },
    ];

    const fields = [

        {
            name: "origin_terminal_id",
            label: "Origin Terminal",
            type: "select",
            options: terminals.map(terminal => ({
                value: terminal.terminal_id,
                label:
                    `${terminal.city} - ${terminal.name}`
            }))
        },

        {
            name: "destination_terminal_id",
            label: "Destination Terminal",
            type: "select",
            options: terminals.map(terminal => ({
                value: terminal.terminal_id,
                label:
                    `${terminal.city} - ${terminal.name}`
            }))
        },

        {
            name: "distance_km",
            label: "Distance (KM)",
            type: "number",
        },

        {
            name: "estimated_duration_min",
            label: "Duration (Minutes)",
            type: "number",
        },

        {
            name: "base_price",
            label: "Base Price",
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

    const handleSubmit = async (formData) => {

        if (editing) {

            await updateItem(editing.route_id, formData);

        } else {

            await createItem(formData);
        }

        setOpen(false);
        setEditing(null);
    };

    const handleDelete = async () => {

        await deleteItem(deleteTarget.route_id);

        setDeleteTarget(null);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div>

            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">

                <h1 className="text-3xl font-bold">
                    Routes
                </h1>

                <div className="flex gap-3">

                    <SearchBar
                        value={search}
                        onChange={setSearch}
                    />

                    <button
                        onClick={() => {
                            setEditing(null);
                            setOpen(true);
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                    >
                        Add Route
                    </button>

                </div>

            </div>

            <DataTable
                columns={columns}
                data={filteredData}
                onEdit={(item) => {
                    setEditing(item);
                    setOpen(true);
                }}
                onDelete={setDeleteTarget}
            />

            <FormModal
                isOpen={open}
                onClose={() => setOpen(false)}
                onSubmit={handleSubmit}
                fields={fields}
                initialData={editing}
                title={editing ? "Edit Route" : "Create Route"}
            />

            <ConfirmDialog
                isOpen={!!deleteTarget}
                title="Delete Route"
                message="Are you sure?"
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />

        </div>
    );
}