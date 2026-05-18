import { useEffect, useState } from 'react'

import toast from 'react-hot-toast'

import api from '../../api/api'

import { useAuth } from '../../context/AuthContext'


export default function MyTickets() {

    const { user } = useAuth()

    const [tickets, setTickets] = useState([])

    const [loading, setLoading] = useState(true)


    useEffect(() => {

        if (!user) return

        fetchTickets()

    }, [user])


    const fetchTickets = async () => {

        try {

            const response = await api.get(
                '/tickets'
            )

            const filtered = response.data.filter(
                (ticket) =>
                    ticket.passenger_id ===
                    user.passenger_id
            )

            setTickets(filtered)

        } catch {

            toast.error(
                'Failed to load tickets'
            )

        } finally {

            setLoading(false)
        }
    }


    if (loading) {

        return (
            <div className='text-center py-20'>
                Loading...
            </div>
        )
    }


    return (

        <div className='space-y-6'>

            <h1
                className='
                    text-4xl
                    font-bold
                '
            >
                My Tickets
            </h1>


            {
                tickets.length === 0 && (

                    <div
                        className='
                            bg-white
                            border
                            rounded-3xl
                            p-10
                            text-center
                        '
                    >

                        <h2 className='text-2xl font-bold'>
                            No tickets yet
                        </h2>

                    </div>
                )
            }


            <div className='space-y-4'>

                {
                    tickets.map((ticket) => (

                        <div
                            key={ticket.ticket_id}
                            className='
                                bg-white
                                border
                                rounded-3xl
                                p-6
                            '
                        >

                            <div
                                className='
                                    flex items-center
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
                                        Ticket #{ticket.ticket_id}
                                    </h2>

                                    <p className='text-zinc-500'>
                                        Seat:
                                        {' '}
                                        {ticket.seat_number}
                                    </p>

                                </div>

                                <span
                                    className='
                                        px-4 py-2
                                        rounded-full
                                        bg-green-100
                                        text-green-700
                                    '
                                >
                                    {ticket.status}
                                </span>

                            </div>

                        </div>

                    ))
                }

            </div>

        </div>
    )
}