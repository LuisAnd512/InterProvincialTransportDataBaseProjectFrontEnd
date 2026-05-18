import { Link, Outlet } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'


export default function ClientLayout() {

    const { user, logout } = useAuth()

    return (
        <div className='min-h-screen bg-zinc-100'>

            <header
                className='
                    bg-white shadow-sm
                    border-b
                '
            >

                <div
                    className='
                        max-w-7xl mx-auto
                        px-6 py-4
                        flex items-center
                        justify-between
                    '
                >

                    <Link
                        to='/'
                        className='text-2xl font-bold'
                    >
                        BusSystem
                    </Link>

                    <nav className='flex gap-6 items-center'>

                        <Link to='/'>
                            Home
                        </Link>

                        <Link to='/trips'>
                            Trips
                        </Link>

                        {
                            user ? (
                                <>

                                    <Link to='/my-tickets'>
                                        My Tickets
                                    </Link>

                                    <button
                                        onClick={logout}
                                        className='
                                            bg-red-500
                                            text-white
                                            px-4 py-2
                                            rounded-xl
                                        '
                                    >
                                        Logout
                                    </button>

                                </>
                            ) : (
                                <>

                                    <Link to='/login'>
                                        Login
                                    </Link>

                                    <Link to='/register'>
                                        Register
                                    </Link>

                                </>
                            )
                        }

                    </nav>

                </div>

            </header>

            <main
                className='
                    max-w-7xl mx-auto
                    px-6 py-10
                '
            >
                <Outlet />
            </main>

        </div>
    )
}