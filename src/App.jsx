import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Passengers from "./pages/Passengers";
import Buses from "./pages/Buses";
import Trips from "./pages/Trips";
import Payments from "./pages/Payments";
import Drivers from "./pages/Drivers";
import Tickets from "./pages/Tickets";
import BRoutes from "./pages/BRoutes";
import Terminals from "./pages/Terminals";


function App() {

    return (
        <BrowserRouter>

            <DashboardLayout>

                <Routes>

                    <Route
                        path="/"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/passengers"
                        element={<Passengers />}
                    />
                    <Route
                        path="/buses"
                        element={<Buses />}
                    />
                    <Route
                        path="/trips"
                        element={<Trips />}
                    />
                    <Route
                        path="/payments"
                        element={<Payments />}
                    />
                    <Route
                        path="/drivers"
                        element={<Drivers />}
                    />
                    <Route
                        path="/tickets"
                        element={<Tickets />}
                    />
                    <Route
                        path="/routes"
                        element={<BRoutes />}
                    />
                    <Route
                        path="/terminals"
                        element={<Terminals />}
                    />
                </Routes>

            </DashboardLayout>

        </BrowserRouter>
    );
}

export default App;
