import { useMemo, useState } from "react";

import useCrud from "../hooks/useCrud";

import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import ConfirmDialog from "../components/ConfirmDialog";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";

export default function Terminals() {

    const {
        data,
        loading,
        createItem,
        updateItem,
        deleteItem,
    } = useCrud("/terminals");

    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const columns = [
        { key: "terminal_id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "city", label: "City" },
        { key: "province", label: "Province" },
        { key: "address", label: "Address" },
    ];

    const fields = [
        { name: "name", label: "Name" },
        { name: "city", label: "City" },
        { name: "province", label: "Province" },
        { name: "address", label: "Address" },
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
            await updateItem(editing.terminal_id, formData);
        } else {
            await createItem(formData);
        }

        setOpen(false);
        setEditing(null);
    };

    const handleDelete = async () => {
        await deleteItem(deleteTarget.terminal_id);
        setDeleteTarget(null);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div>

            <div className="flex justify-between mb-6">

                <h1 className="text-3xl font-bold">
                    Terminals
                </h1>

                <div className="flex gap-3">

                    <SearchBar
                        value={search}
                        onChange={setSearch}
                    />

                    <button
                        onClick={() => setOpen(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                    >
                        Add Terminal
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
                onClose={() => {
                    setOpen(false);
                    setEditing(null);
                }}
                onSubmit={handleSubmit}
                fields={fields}
                initialData={editing}
                title={editing ? "Edit Terminal" : "Create Terminal"}
            />

            <ConfirmDialog
                isOpen={!!deleteTarget}
                title="Delete Terminal"
                message="Are you sure?"
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />

        </div>
    );
}