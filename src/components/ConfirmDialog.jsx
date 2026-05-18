export default function ConfirmDialog({
    isOpen,
    title,
    message,
    onConfirm,
    onCancel,
}) {

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-2xl p-6 w-full max-w-md">

                <h2 className="text-2xl font-bold mb-4">
                    {title}
                </h2>

                <p className="mb-6 text-zinc-600">
                    {message}
                </p>

                <div className="flex justify-end gap-3">

                    <button
                        onClick={onCancel}
                        className="border px-4 py-2 rounded-xl"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}