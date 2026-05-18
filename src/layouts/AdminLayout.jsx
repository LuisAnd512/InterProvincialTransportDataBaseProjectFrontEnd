import { Link, Outlet, useLocation } from 'react-router-dom'

import {
    LayoutDashboard,
    Users,
    Bus,
    UserCog,
    Route,
    MapPinned,
    Ticket,
    CreditCard,
    Building2,
} from 'lucide-react'


const menuItems = [
    {
        name: 'Dashboard',
        path: '/admin',
        icon: LayoutDashboard,
    },

    {
        name: 'Passengers',
        path: '/admin/passengers',
        icon: Users,
    },

    {
        name: 'Buses',
        path: '/admin/buses',
        icon: Bus,
    },

    {
        name: 'Drivers',
        path: '/admin/drivers',
        icon: UserCog,
    },

    {
        name: 'Routes',
        path: '/admin/routes',
        icon: Route,
    },

    {
        name: 'Trips',
        path: '/admin/trips',
        icon: MapPinned,
    },

    {
        name: 'Tickets',
        path: '/admin/tickets',
        icon: Ticket,
    },

    {
        name: 'Payments',
        path: '/admin/payments',
        icon: CreditCard,
    },

    {
        name: 'Terminals',
        path: '/admin/terminals',
        icon: Building2,
    },
]


export default function AdminLayout() {

    const location = useLocation()

    return (

        <div className='min-h-screen bg-zinc-100 flex'>

            {/* SIDEBAR */}

            <aside
                className='
                    w-72 bg-white
                    border-r
                    shadow-sm
                    flex flex-col
                '
            >

                {/* LOGO */}

                <div
                    className='
                        h-20 flex items-center
                        px-8 border-b
                    '
                >

                    <Link
                        to='/admin'
                        className='
                            text-2xl
                            font-bold
                            tracking-tight
                        '
                    >
                        Bus Admin
                    </Link>

                </div>

                {/* MENU */}

                <nav
                    className='
                        flex-1
                        p-4
                        space-y-2
                    '
                >

                    {
                        menuItems.map((item) => {

                            const Icon = item.icon

                            const active =
                                location.pathname === item.path

                            return (

                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`
                                        flex items-center gap-4
                                        px-4 py-3 rounded-2xl
                                        transition-all duration-200
                                        font-medium

                                        ${
                                            active
                                                ? `
                                                    bg-blue-600
                                                    text-white
                                                    shadow
                                                `
                                                : `
                                                    text-zinc-700
                                                    hover:bg-zinc-100
                                                `
                                        }
                                    `}
                                >

                                    <Icon size={22} />

                                    <span>
                                        {item.name}
                                    </span>

                                </Link>

                            )
                        })
                    }

                </nav>

                {/* FOOTER */}

                <div
                    className='
                        border-t
                        p-5
                    '
                >

                    <Link
                        to='/'
                        className='
                            block text-center
                            bg-zinc-900
                            text-white
                            py-3 rounded-2xl
                            hover:opacity-90
                            transition
                        '
                    >
                        Go To Client Site
                    </Link>

                </div>

            </aside>

            {/* CONTENT */}

            <div className='flex-1 flex flex-col'>

                {/* TOPBAR */}

                <header
                    className='
                        h-20 bg-white
                        border-b
                        px-8
                        flex items-center
                        justify-between
                    '
                >

                    <div>

                        <h1
                            className='
                                text-2xl font-bold
                            '
                        >
                            Administration Panel
                        </h1>

                        <p
                            className='
                                text-sm text-zinc-500
                            '
                        >
                            Transportation Management System
                        </p>

                    </div>

                    <div
                        className='
                            flex items-center gap-4
                        '
                    >

                        <div
                            className='
                                w-11 h-11
                                rounded-full
                                bg-blue-600
                                text-white
                                flex items-center
                                justify-center
                                font-bold
                            '
                        >
                            A
                        </div>

                    </div>

                </header>

                {/* PAGE CONTENT */}

                <main
                    className='
                        flex-1
                        p-8
                        overflow-auto
                    '
                >

                    <Outlet />

                </main>

            </div>

        </div>

    )
}