import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import StatusModal from "../components/StatusModal";

export default function Drivers() {

    const {
        data,
        loading,
        createItem,
        updateItem,
        updateStatus,
    } = useCrud("/drivers");

    const [search, setSearch] = useState("");

    const [openForm, setOpenForm] = useState(false);

    const [editing, setEditing] = useState(null);

    const [statusTarget, setStatusTarget] = useState(null);

    const columns = [
        { key: "driver_id", label: "ID" },
        { key: "full_name", label: "Name" },
        { key: "license_number", label: "License" },
        { key: "phone", label: "Phone" },
        { key: "hire_date", label: "Hire Date" },
        { key: "status", label: "Status" },
    ];

    const fields = [
        {
            name: "full_name",
            label: "Full Name",
        },
        {
            name: "license_number",
            label: "License Number",
        },
        {
            name: "phone",
            label: "Phone",
        },
        {
            name: "hire_date",
            label: "Hire Date",
            type: "date",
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
                editing.driver_id,
                formData
            );

        } else {

            await createItem(formData);
        }

        setOpenForm(false);
        setEditing(null);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div>

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h1 className="text-3xl font-bold">
                        Drivers
                    </h1>

                    <p className="text-zinc-500">
                        Manage transportation drivers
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
                        Add Driver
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
                onSubmit={handleSubmit}
                fields={fields}
                initialData={editing}
                title={
                    editing
                        ? "Edit Driver"
                        : "Create Driver"
                }
            />

            <StatusModal
                isOpen={!!statusTarget}
                onClose={() => setStatusTarget(null)}
                onSubmit={(status) => {
                    updateStatus(
                        statusTarget.driver_id,
                        status
                    );

                    setStatusTarget(null);
                }}
                currentStatus={statusTarget?.status}
                availableStatuses={[
                    "active",
                    "inactive",
                ]}
            />

        </div>
    );
}