import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import StatusModal from "../components/StatusModal";

export default function Buses() {

    const {
        data,
        loading,
        createItem,
        updateItem,
        updateStatus,
    } = useCrud("/buses");

    const [search, setSearch] = useState("");

    const [openForm, setOpenForm] = useState(false);

    const [editing, setEditing] = useState(null);

    const [statusTarget, setStatusTarget] = useState(null);

    const columns = [
        { key: "bus_id", label: "ID" },
        { key: "license_plate", label: "Plate" },
        { key: "model", label: "Model" },
        { key: "capacity", label: "Capacity" },
        { key: "status", label: "Status" },
    ];

    const fields = [
        {
            name: "license_plate",
            label: "License Plate",
        },
        {
            name: "model",
            label: "Model",
        },
        {
            name: "capacity",
            label: "Capacity",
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

            await updateItem(
                editing.bus_id,
                formData
            );

        } else {

            await createItem(formData);
        }

        setOpenForm(false);
        setEditing(null);
    };

    const handleEdit = (item) => {

        setEditing(item);

        setOpenForm(true);
    };

    const handleStatusUpdate = async (status) => {

        await updateStatus(
            statusTarget.bus_id,
            status
        );

        setStatusTarget(null);
    };

    if (loading) {

        return <LoadingSpinner />;
    }

    return (
        <div>

            <div
                className="
                    flex justify-between items-center
                    mb-6 gap-4 flex-wrap
                "
            >

                <div>

                    <h1 className="text-3xl font-bold">
                        Buses
                    </h1>

                    <p className="text-zinc-500">
                        Manage transportation fleet
                    </p>

                </div>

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
                        Add Bus
                    </button>

                </div>

            </div>

            <div
                className="
                    grid grid-cols-1 md:grid-cols-4
                    gap-4 mb-6
                "
            >

                <div className="bg-white p-4 rounded-2xl shadow">

                    <p className="text-zinc-500">
                        Total
                    </p>

                    <h2 className="text-3xl font-bold">
                        {data.length}
                    </h2>

                </div>

                <div className="bg-white p-4 rounded-2xl shadow">

                    <p className="text-zinc-500">
                        Active
                    </p>

                    <h2 className="text-3xl font-bold text-green-600">
                        {
                            data.filter(
                                x => x.status === "active"
                            ).length
                        }
                    </h2>

                </div>

                <div className="bg-white p-4 rounded-2xl shadow">

                    <p className="text-zinc-500">
                        Maintenance
                    </p>

                    <h2 className="text-3xl font-bold text-yellow-600">
                        {
                            data.filter(
                                x => x.status === "maintenance"
                            ).length
                        }
                    </h2>

                </div>

                <div className="bg-white p-4 rounded-2xl shadow">

                    <p className="text-zinc-500">
                        Retired
                    </p>

                    <h2 className="text-3xl font-bold text-red-600">
                        {
                            data.filter(
                                x => x.status === "retired"
                            ).length
                        }
                    </h2>

                </div>

            </div>

            <DataTable
                columns={columns}
                data={filteredData}
                onEdit={handleEdit}
                onStatus={setStatusTarget}
            />

            <FormModal
                isOpen={openForm}
                onClose={() => setOpenForm(false)}
                onSubmit={handleSubmit}
                fields={fields}
                initialData={editing}
                title={
                    editing
                        ? "Edit Bus"
                        : "Create Bus"
                }
            />

            <StatusModal
                isOpen={!!statusTarget}
                onClose={() => setStatusTarget(null)}
                onSubmit={handleStatusUpdate}
                currentStatus={statusTarget?.status}
                availableStatuses={[
                    "active",
                    "maintenance",
                    "retired",
                ]}
            />

        </div>
    );
}