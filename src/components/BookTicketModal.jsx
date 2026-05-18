import { useState } from 'react'

import toast from 'react-hot-toast'

import api from '../api/api'

import { useAuth } from '../context/AuthContext'


export default function BookTicketModal({
    trip,
    onClose,
}) {

    const { user } = useAuth()

    const [loading, setLoading] = useState(false)

    const [seatNumber, setSeatNumber] = useState('')


    const handleBook = async () => {

        if (!user) {
            toast.error(
                'You must login first'
            )

            return
        }

        if (!seatNumber) {
            toast.error(
                'Select a seat'
            )

            return
        }

        try {

            setLoading(true)

            await api.post(
                '/tickets',
                {
                    trip_id: trip.trip_id,
                    passenger_id:
                        user.passenger_id,
                    seat_number: seatNumber,
                    price:
                        trip.route?.base_price || 0,
                    status: 'booked',
                }
            )

            toast.success(
                'Ticket booked successfully'
            )

            onClose()

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                'Booking failed'
            )

        } finally {

            setLoading(false)
        }
    }


    return (

        <div
            className='
                fixed inset-0
                bg-black/50
                flex items-center
                justify-center
                z-50
            '
        >

            <div
                className='
                    bg-white
                    rounded-3xl
                    p-8
                    w-full
                    max-w-lg
                '
            >

                <div
                    className='
                        flex items-center
                        justify-between
                    '
                >

                    <h2
                        className='
                            text-3xl font-bold
                        '
                    >
                        Book Ticket
                    </h2>

                    <button
                        onClick={onClose}
                        className='text-2xl'
                    >
                        ×
                    </button>

                </div>


                <div className='mt-8 space-y-4'>

                    <div>

                        <p className='text-zinc-500'>
                            Route
                        </p>

                        <p className='font-medium'>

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


                    <div>

                        <p className='text-zinc-500'>
                            Departure
                        </p>

                        <p className='font-medium'>
                            {
                                new Date(
                                    trip.departure_datetime
                                ).toLocaleString()
                            }
                        </p>

                    </div>


                    <div>

                        <p className='text-zinc-500'>
                            Price
                        </p>

                        <p className='font-medium'>
                            $
                            {
                                trip.route?.base_price
                            }
                        </p>

                    </div>


                    <div>

                        <label
                            className='
                                block mb-2
                                font-medium
                            '
                        >
                            Seat Number
                        </label>

                        <input
                            type='text'
                            placeholder='Example: A1'
                            value={seatNumber}
                            onChange={(e) =>
                                setSeatNumber(
                                    e.target.value
                                )
                            }
                            className='
                                w-full
                                border
                                rounded-2xl
                                p-4
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                            '
                        />

                    </div>

                </div>


                <div
                    className='
                        flex gap-4
                        mt-8
                    '
                >

                    <button
                        onClick={onClose}
                        className='
                            flex-1
                            border
                            py-4
                            rounded-2xl
                        '
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleBook}
                        disabled={loading}
                        className='
                            flex-1
                            bg-blue-600
                            hover:bg-blue-700
                            transition-all
                            text-white
                            py-4
                            rounded-2xl
                            disabled:opacity-50
                        '
                    >
                        {
                            loading
                                ? 'Booking...'
                                : 'Confirm Booking'
                        }
                    </button>

                </div>

            </div>

        </div>
    )
}