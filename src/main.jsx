import React from 'react'
import ReactDOM from 'react-dom/client'

import {
    BrowserRouter,
    Routes,
    Route,
} from 'react-router-dom'

import { Toaster } from 'react-hot-toast'

import './index.css'

import { AuthProvider } from './context/AuthContext'

/* CLIENT */

import ClientLayout from './layouts/ClientLayout'

import Home from './pages/client/Home'
import Login from './pages/client/Login'
import Register from './pages/client/Register'
import Trips from './pages/client/Trips'
import MyTickets from './pages/client/MyTickets'

/* ADMIN */

import AdminLayout from './layouts/AdminLayout'

import Dashboard from './pages/Dashboard'

import Passengers from './pages/Passengers'
import Buses from './pages/Buses'
import Drivers from './pages/Drivers'
import BRoutes from './pages/BRoutes'
import ATrips from './pages/Trips'
import Tickets from './pages/Tickets'
import Payments from './pages/Payments'
import Terminals from './pages/Terminals'

ReactDOM.createRoot(
    document.getElementById('root')
).render(

    <React.StrictMode>

        <AuthProvider>

            <BrowserRouter>

                <Toaster position='top-right' />

                <Routes>

                    {/* ================= CLIENT ================= */}

                    <Route
                        path='/'
                        element={<ClientLayout />}
                    >

                        <Route
                            index
                            element={<Home />}
                        />

                        <Route
                            path='login'
                            element={<Login />}
                        />

                        <Route
                            path='register'
                            element={<Register />}
                        />

                        <Route
                            path='trips'
                            element={<Trips />}
                        />

                        <Route
                            path='my-tickets'
                            element={<MyTickets />}
                        />                        

                    </Route>

                    {/* ================= ADMIN ================= */}

                    <Route
                        path='/admin'
                        element={<AdminLayout />}
                    >

                        <Route
                            index
                            element={<Dashboard />}
                        />

                        <Route
                            path='passengers'
                            element={<Passengers />}
                        />

                        <Route
                            path='buses'
                            element={<Buses />}
                        />

                        <Route
                            path='drivers'
                            element={<Drivers />}
                        />

                        <Route
                            path='routes'
                            element={<BRoutes />}
                        />

                        <Route
                            path='trips'
                            element={<ATrips />}
                        />

                        <Route
                            path='tickets'
                            element={<Tickets />}
                        />

                        <Route
                            path='payments'
                            element={<Payments />}
                        />

                        <Route
                            path='terminals'
                            element={<Terminals />}
                        />

                    </Route>

                </Routes>

            </BrowserRouter>

        </AuthProvider>

    </React.StrictMode>
)