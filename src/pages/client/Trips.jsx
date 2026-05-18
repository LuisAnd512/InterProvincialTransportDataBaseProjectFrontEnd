import { useEffect, useMemo, useState } from 'react'

import {
    Search,
    Calendar,
    Bus,
    User,
    MapPin,
    Clock,
} from 'lucide-react'

import toast from 'react-hot-toast'

import api from '../../api/api'

import BookTicketModal from '../../components/BookTicketModal'

export default function Trips() {

    const [trips, setTrips] = useState([])

    const [loading, setLoading] = useState(true)

    const [search, setSearch] = useState('')

    const [selectedStatus, setSelectedStatus] = useState('all')

    const [selectedTrip, setSelectedTrip] = useState(null)

    useEffect(() => {

        fetchTrips()

    }, [])


    const fetchTrips = async () => {

        try {

            setLoading(true)

            const response = await api.get(
                '/trips'
            )

            setTrips(response.data)

        } catch (error) {

            toast.error(
                'Failed to load trips'
            )

        } finally {

            setLoading(false)

        }
    }


    const filteredTrips = useMemo(() => {

        return trips.filter((trip) => {

            const origin =
                trip.route?.origin_terminal?.city || ''

            const destination =
                trip.route?.destination_terminal?.city || ''

            const driver =
                trip.driver?.full_name || ''

            const bus =
                trip.bus?.license_plate || ''

            const searchText = `
                ${origin}
                ${destination}
                ${driver}
                ${bus}
            `.toLowerCase()

            const matchesSearch =
                searchText.includes(
                    search.toLowerCase()
                )

            const matchesStatus =
                selectedStatus === 'all'
                    ? true
                    : trip.status === selectedStatus

            return (
                matchesSearch &&
                matchesStatus
            )
        })

    }, [trips, search, selectedStatus])


    if (loading) {

        return (

            <div
                className='
                    flex items-center
                    justify-center
                    h-[60vh]
                '
            >

                <div
                    className='
                        h-16 w-16
                        rounded-full
                        border-4
                        border-blue-500
                        border-t-transparent
                        animate-spin
                    '
                />

            </div>
        )
    }


    return (

        <div className='space-y-8'>

            {/* HEADER */}

            <div
                className='
                    bg-white
                    rounded-3xl
                    shadow-sm
                    border
                    p-8
                '
            >

                <h1
                    className='
                        text-4xl
                        font-bold
                    '
                >
                    Available Trips
                </h1>

                <p
                    className='
                        text-zinc-500
                        mt-2
                    '
                >
                    Search and book your next trip
                </p>

                {/* FILTERS */}

                <div
                    className='
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        gap-4
                        mt-8
                    '
                >

                    {/* SEARCH */}

                    <div className='relative'>

                        <Search
                            className='
                                absolute
                                left-4
                                top-1/2
                                -translate-y-1/2
                                text-zinc-400
                            '
                            size={20}
                        />

                        <input
                            type='text'
                            placeholder='Search city, bus, driver...'
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            className='
                                w-full
                                pl-12
                                pr-4
                                py-4
                                rounded-2xl
                                border
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                            '
                        />

                    </div>

                    {/* STATUS */}

                    <select
                        value={selectedStatus}
                        onChange={(e) =>
                            setSelectedStatus(
                                e.target.value
                            )
                        }
                        className='
                            w-full
                            px-4
                            py-4
                            rounded-2xl
                            border
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        '
                    >

                        <option value='all'>
                            All Status
                        </option>

                        <option value='scheduled'>
                            Scheduled
                        </option>

                        <option value='in_progress'>
                            In Progress
                        </option>

                        <option value='completed'>
                            Completed
                        </option>

                    </select>

                </div>

            </div>


            {/* EMPTY */}

            {
                filteredTrips.length === 0 && (

                    <div
                        className='
                            bg-white
                            rounded-3xl
                            shadow-sm
                            border
                            p-16
                            text-center
                        '
                    >

                        <h2
                            className='
                                text-2xl
                                font-bold
                            '
                        >
                            No trips found
                        </h2>

                        <p
                            className='
                                text-zinc-500
                                mt-2
                            '
                        >
                            Try changing the filters
                        </p>

                    </div>
                )
            }


            {/* TRIPS GRID */}

            <div
                className='
                    grid
                    grid-cols-1
                    xl:grid-cols-2
                    gap-6
                '
            >

                {
                    filteredTrips.map((trip) => (

                        <div
                            key={trip.trip_id}
                            className='
                                bg-white
                                rounded-3xl
                                border
                                shadow-sm
                                overflow-hidden
                            '
                        >

                            {/* TOP */}

                            <div
                                className='
                                    p-6
                                    border-b
                                '
                            >

                                <div
                                    className='
                                        flex
                                        items-center
                                        justify-between
                                    '
                                >

                                    <div>

                                        <h2
                                            className='
                                                text-2xl
                                                font-bold
                                            '
                                        >
                                            {
                                                trip.route
                                                    ?.origin_terminal
                                                    ?.city
                                            }

                                            {' → '}

                                            {
                                                trip.route
                                                    ?.destination_terminal
                                                    ?.city
                                            }

                                        </h2>

                                        <p
                                            className='
                                                text-zinc-500
                                                mt-1
                                            '
                                        >
                                            Trip #{trip.trip_id}
                                        </p>

                                    </div>

                                    <span
                                        className='
                                            px-4 py-2
                                            rounded-full
                                            text-sm
                                            font-medium
                                            bg-green-100
                                            text-green-700
                                        '
                                    >
                                        {trip.status}
                                    </span>

                                </div>

                            </div>


                            {/* BODY */}

                            <div
                                className='
                                    p-6
                                    space-y-5
                                '
                            >

                                {/* DATE */}

                                <div
                                    className='
                                        flex
                                        items-center
                                        gap-3
                                    '
                                >

                                    <Calendar size={20} />

                                    <div>

                                        <p className='font-medium'>
                                            Departure
                                        </p>

                                        <p
                                            className='
                                                text-zinc-500
                                                text-sm
                                            '
                                        >
                                            {
                                                new Date(
                                                    trip.departure_datetime
                                                ).toLocaleString()
                                            }
                                        </p>

                                    </div>

                                </div>


                                {/* ARRIVAL */}

                                <div
                                    className='
                                        flex
                                        items-center
                                        gap-3
                                    '
                                >

                                    <Clock size={20} />

                                    <div>

                                        <p className='font-medium'>
                                            Arrival
                                        </p>

                                        <p
                                            className='
                                                text-zinc-500
                                                text-sm
                                            '
                                        >
                                            {
                                                new Date(
                                                    trip.arrival_datetime
                                                ).toLocaleString()
                                            }
                                        </p>

                                    </div>

                                </div>


                                {/* BUS */}

                                <div
                                    className='
                                        flex
                                        items-center
                                        gap-3
                                    '
                                >

                                    <Bus size={20} />

                                    <div>

                                        <p className='font-medium'>
                                            Bus
                                        </p>

                                        <p
                                            className='
                                                text-zinc-500
                                                text-sm
                                            '
                                        >
                                            {
                                                trip.bus
                                                    ?.license_plate
                                            }
                                        </p>

                                    </div>

                                </div>


                                {/* DRIVER */}

                                <div
                                    className='
                                        flex
                                        items-center
                                        gap-3
                                    '
                                >

                                    <User size={20} />

                                    <div>

                                        <p className='font-medium'>
                                            Driver
                                        </p>

                                        <p
                                            className='
                                                text-zinc-500
                                                text-sm
                                            '
                                        >
                                            {
                                                trip.driver
                                                    ?.full_name
                                            }
                                        </p>

                                    </div>

                                </div>


                                {/* ROUTE */}

                                <div
                                    className='
                                        flex
                                        items-center
                                        gap-3
                                    '
                                >

                                    <MapPin size={20} />

                                    <div>

                                        <p className='font-medium'>
                                            Route
                                        </p>

                                        <p
                                            className='
                                                text-zinc-500
                                                text-sm
                                            '
                                        >

                                            {
                                                trip.route
                                                    ?.origin_terminal
                                                    ?.city
                                            }

                                            {' ('}

                                            {
                                                trip.route
                                                    ?.origin_terminal
                                                    ?.name
                                            }

                                            {')'}

                                            {' → '}

                                            {
                                                trip.route
                                                    ?.destination_terminal
                                                    ?.city
                                            }

                                            {' ('}

                                            {
                                                trip.route
                                                    ?.destination_terminal
                                                    ?.name
                                            }

                                            {')'}

                                        </p>
                                        

                                    </div>

                                </div>

                            </div>


                            {/* FOOTER */}

                            <div
                                className='
                                    p-6
                                    border-t
                                    bg-zinc-50
                                '
                            >

                                <button
                                    onClick={() =>
                                        setSelectedTrip(trip)
                                    }
                                    className='
                                        w-full
                                        bg-blue-600
                                        hover:bg-blue-700
                                        transition-all
                                        text-white
                                        py-4
                                        rounded-2xl
                                        font-medium
                                    '
                                >
                                    Book Ticket
                                </button>

                            </div>

                            {
                                selectedTrip && (

                                    <BookTicketModal
                                        trip={selectedTrip}
                                        onClose={() =>
                                            setSelectedTrip(null)
                                        }
                                    />
                                )
                            }

                        </div>

                    ))
                }

            </div>

        </div>
    )
}