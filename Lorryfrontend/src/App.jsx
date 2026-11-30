import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLayout from "./AdminLayout";
import ProtectedRoute from "./auth/ProtectedRoute";

import RideCustomer from "./Lorrycustomer/FrontCustomer";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Ride from "../src/Lorrycustomer/component/Ride";

import Dashboard from "./component/Dashboard";
import Customer from "./component/Customer";
import Driver from "./component/Driver";
import Track from "./component/Track";
import Report from "./component/Report";
import DriverAdmin from "./DriverLorry/component/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer Site */}
        <Route path="/" element={<RideCustomer />} />
        <Route path="/ride" element={<Ride />} />
        <Route path="/driveradmin" element={<DriverAdmin />} />

        {/* Admin Authentication - Public */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/register" element={<Register />} />

        {/* Protected Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="customer" element={<Customer />} />
            <Route path="lorry" element={<Driver />} />
            <Route path="tracking" element={<Track />} />
            <Route path="report" element={<Report />} />
          </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;