export default function StatusBadge({ status }) {

    const styles = {
        active: "bg-green-100 text-green-700",
        maintenance: "bg-yellow-100 text-yellow-700",
        retired: "bg-red-100 text-red-700",

        inactive: "bg-zinc-200 text-zinc-700",

        scheduled: "bg-blue-100 text-blue-700",
        in_progress: "bg-yellow-100 text-yellow-700",
        completed: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-700",

        booked: "bg-indigo-100 text-indigo-700",
        used: "bg-green-100 text-green-700",

        failed: "bg-red-100 text-red-700",
        refunded: "bg-orange-100 text-orange-700",
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[status]}`}
        >
            {status}
        </span>
    );
}