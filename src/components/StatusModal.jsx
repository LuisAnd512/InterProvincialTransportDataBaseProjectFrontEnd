import { useState } from "react";

export default function StatusModal({
    isOpen,
    onClose,
    onSubmit,
    currentStatus,
    availableStatuses,
}) {

    const [status, setStatus] = useState(currentStatus || "");

    if (!isOpen) return null;

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit(status);
    };

    return (
        <div
            className="
                fixed inset-0 bg-black/50
                flex items-center justify-center z-50
            "
        >

            <div
                className="
                    bg-white rounded-2xl p-6
                    w-full max-w-md
                "
            >

                <h2 className="text-2xl font-bold mb-6">
                    Change Status
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <div>

                        <label className="block mb-2 font-medium">
                            New Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="
                                w-full border rounded-xl
                                p-3
                            "
                        >

                            {availableStatuses.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}

                        </select>

                    </div>

                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                border px-4 py-2 rounded-xl
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="
                                bg-blue-600 text-white
                                px-4 py-2 rounded-xl
                            "
                        >
                            Save
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}