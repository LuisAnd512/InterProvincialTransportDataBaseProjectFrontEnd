import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Bus,
    Users,
    Route,
    MapPinned,
    CreditCard,
    Ticket,
    CalendarClock,
} from "lucide-react";

export default function Sidebar() {

    const links = [
        {
            to: "/",
            label: "Dashboard",
            icon: LayoutDashboard,
        },
        {
            to: "/passengers",
            label: "Passengers",
            icon: Users,
        },
        {
            to: "/buses",
            label: "Buses",
            icon: Bus,
        },
        {
            to: "/drivers",
            label: "Drivers",
            icon: Users,
        },
        {
            to: "/trips",
            label: "Trips",
            icon: CalendarClock,
        },
        {
            to: "/tickets",
            label: "Tickets",
            icon: Ticket,
        },
        {
            to: "/payments",
            label: "Payments",
            icon: CreditCard,
        },
        {
            to: "/routes",
            label: "Routes",
            icon: Route,
        },
        {
            to: "/terminals",
            label: "Terminals",
            icon: MapPinned,
        },
    ];

    return (
        <aside
            className="
                w-72 min-h-screen
                bg-white border-r
                p-6
                flex flex-col
            "
        >

            <div className="mb-10">

                <h1
                    className="
                        text-3xl font-bold
                        tracking-tight
                    "
                >
                    APIDB
                </h1>

                <p className="text-zinc-500 text-sm mt-1">
                    Transportation Management
                </p>

            </div>

            <nav className="flex flex-col gap-2">

                {links.map((link) => {

                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) =>
                                `
                                flex items-center gap-3
                                px-4 py-3 rounded-2xl
                                transition-all duration-200
                                font-medium
                                ${
                                    isActive
                                        ? `
                                            bg-blue-600
                                            text-white
                                            shadow-lg
                                          `
                                        : `
                                            text-zinc-700
                                            hover:bg-zinc-100
                                          `
                                }
                                `
                            }
                        >

                            <Icon size={20} />

                            <span>
                                {link.label}
                            </span>

                        </NavLink>
                    );
                })}

            </nav>

            <div className="mt-auto pt-6">

                <div
                    className="
                        bg-zinc-100 rounded-2xl
                        p-4
                    "
                >

                    <p className="text-sm text-zinc-500">
                        System Status
                    </p>

                    <div
                        className="
                            flex items-center gap-2
                            mt-2
                        "
                    >

                        <div
                            className="
                                w-3 h-3
                                bg-green-500
                                rounded-full
                            "
                        />

                        <span className="font-medium">
                            Online
                        </span>

                    </div>

                </div>

            </div>

        </aside>
    );
}