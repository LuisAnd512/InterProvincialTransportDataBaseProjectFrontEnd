import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
} from "recharts";

import useCrud from "../hooks/useCrud";

export default function Dashboard() {

    const { data: buses } = useCrud("/buses");

    const { data: drivers } = useCrud("/drivers");

    const { data: trips } = useCrud("/trips");

    const { data: tickets } = useCrud("/tickets");

    const { data: payments } = useCrud("/payments");

    // ─────────────────────────────
    // METRICS
    // ─────────────────────────────

    const activeBuses = buses.filter(
        x => x.status === "active"
    ).length;

    const maintenanceBuses = buses.filter(
        x => x.status === "maintenance"
    ).length;

    const completedTrips = trips.filter(
        x => x.status === "completed"
    ).length;

    const cancelledTrips = trips.filter(
        x => x.status === "cancelled"
    ).length;

    const totalRevenue = payments
        .filter(x => x.status === "completed")
        .reduce(
            (acc, curr) => acc + Number(curr.amount),
            0
        );

    // ─────────────────────────────
    // CHART DATA
    // ─────────────────────────────

    const tripStatusData = [
        {
            name: "Scheduled",
            value: trips.filter(
                x => x.status === "scheduled"
            ).length
        },
        {
            name: "In Progress",
            value: trips.filter(
                x => x.status === "in_progress"
            ).length
        },
        {
            name: "Completed",
            value: trips.filter(
                x => x.status === "completed"
            ).length
        },
        {
            name: "Cancelled",
            value: trips.filter(
                x => x.status === "cancelled"
            ).length
        },
    ];

    const paymentData = [
        {
            name: "Completed",
            value: payments.filter(
                x => x.status === "completed"
            ).length
        },
        {
            name: "Refunded",
            value: payments.filter(
                x => x.status === "refunded"
            ).length
        },
        {
            name: "Failed",
            value: payments.filter(
                x => x.status === "failed"
            ).length
        },
    ];

    const COLORS = [
        "#2563eb",
        "#16a34a",
        "#dc2626",
        "#ca8a04",
    ];

    return (
        <div className="space-y-8">

            {/* HEADER */}

            <div>

                <h1 className="text-4xl font-bold">
                    Dashboard
                </h1>

                <p className="text-zinc-500 mt-1">
                    Transportation Management Overview
                </p>

            </div>

            {/* KPI CARDS */}

            <div
                className="
                    grid grid-cols-1
                    sm:grid-cols-2
                    xl:grid-cols-5
                    gap-6
                "
            >

                <DashboardCard
                    title="Revenue"
                    value={`$${totalRevenue.toFixed(2)}`}
                />

                <DashboardCard
                    title="Active Buses"
                    value={activeBuses}
                />

                <DashboardCard
                    title="Maintenance"
                    value={maintenanceBuses}
                />

                <DashboardCard
                    title="Completed Trips"
                    value={completedTrips}
                />

                <DashboardCard
                    title="Cancelled Trips"
                    value={cancelledTrips}
                />

            </div>

            {/* ALERTS */}

            <div
                className="
                    bg-white rounded-2xl
                    p-6 shadow
                "
            >

                <h2 className="text-2xl font-bold mb-4">
                    Operational Alerts
                </h2>

                <div className="space-y-3">

                    {maintenanceBuses > 0 && (

                        <AlertItem
                            text={`${maintenanceBuses} buses currently in maintenance`}
                        />

                    )}

                    {cancelledTrips > 0 && (

                        <AlertItem
                            text={`${cancelledTrips} cancelled trips detected`}
                        />

                    )}

                    {payments.filter(
                        x => x.status === "failed"
                    ).length > 0 && (

                        <AlertItem
                            text={`
                                ${
                                    payments.filter(
                                        x => x.status === "failed"
                                    ).length
                                }
                                failed payments
                            `}
                        />

                    )}

                    {maintenanceBuses === 0 &&
                        cancelledTrips === 0 && (
                        <p className="text-green-600 font-medium">
                            No critical alerts.
                        </p>
                    )}

                </div>

            </div>

            {/* CHARTS */}

            <div
                className="
                    grid grid-cols-1
                    xl:grid-cols-2
                    gap-6
                "
            >

                {/* TRIPS CHART */}

                <div
                    className="
                        bg-white rounded-2xl
                        p-6 shadow h-[400px]
                    "
                >

                    <h2 className="text-2xl font-bold mb-6">
                        Trips by Status
                    </h2>

                    <ResponsiveContainer width="100%" height="100%">

                        <BarChart data={tripStatusData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Legend />

                            <Bar dataKey="value" />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                {/* PAYMENTS CHART */}

                <div
                    className="
                        bg-white rounded-2xl
                        p-6 shadow h-[400px]
                    "
                >

                    <h2 className="text-2xl font-bold mb-6">
                        Payments Overview
                    </h2>

                    <ResponsiveContainer width="100%" height="100%">

                        <PieChart>

                            <Pie
                                data={paymentData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={120}
                                label
                            >

                                {paymentData.map((entry, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* QUICK STATS */}

            <div
                className="
                    grid grid-cols-1
                    md:grid-cols-3
                    gap-6
                "
            >

                <QuickStat
                    title="Drivers"
                    value={drivers.length}
                />

                <QuickStat
                    title="Tickets"
                    value={tickets.length}
                />

                <QuickStat
                    title="Payments"
                    value={payments.length}
                />

            </div>

            {/* RECENT TRIPS */}

            <div
                className="
                    bg-white rounded-2xl
                    p-6 shadow
                "
            >

                <h2 className="text-2xl font-bold mb-6">
                    Recent Trips
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b">

                                <th className="text-left p-3">
                                    Trip ID
                                </th>

                                <th className="text-left p-3">
                                    Route
                                </th>

                                <th className="text-left p-3">
                                    Departure
                                </th>

                                <th className="text-left p-3">
                                    Status
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {trips
                                .slice(-5)
                                .reverse()
                                .map((trip) => (

                                <tr
                                    key={trip.trip_id}
                                    className="border-b"
                                >

                                    <td className="p-3">
                                        #{trip.trip_id}
                                    </td>

                                    <td className="p-3">
                                        Route {trip.route_id}
                                    </td>

                                    <td className="p-3">
                                        {
                                            new Date(
                                                trip.departure_datetime
                                            ).toLocaleString()
                                        }
                                    </td>

                                    <td className="p-3">
                                        <span
                                            className="
                                                px-3 py-1 rounded-full
                                                bg-zinc-100 text-sm
                                            "
                                        >
                                            {trip.status}
                                        </span>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

// ─────────────────────────────
// COMPONENTS
// ─────────────────────────────

function DashboardCard({ title, value }) {

    return (
        <div
            className="
                bg-white rounded-2xl
                p-6 shadow
            "
        >

            <p className="text-zinc-500">
                {title}
            </p>

            <h2 className="text-4xl font-bold mt-2">
                {value}
            </h2>

        </div>
    );
}

function AlertItem({ text }) {

    return (
        <div
            className="
                bg-yellow-50 border
                border-yellow-200
                text-yellow-800
                p-4 rounded-xl
            "
        >
            ⚠ {text}
        </div>
    );
}

function QuickStat({ title, value }) {

    return (
        <div
            className="
                bg-white rounded-2xl
                p-6 shadow
            "
        >

            <p className="text-zinc-500">
                {title}
            </p>

            <h2 className="text-3xl font-bold mt-2">
                {value}
            </h2>

        </div>
    );
}