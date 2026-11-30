import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLayout from "./AdminLayout";
import ProtectedRoute from "./auth/ProtectedRoute";

import RideCustomer from "./Lorrycustomer/FrontCustomer";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Ride from "../src/Lorrycustomer/component/Ride"

import Dashboard from "./component/Dashboard";
import Customer from "./component/Customer";
import Driver from "./component/Driver";
import Track from "./component/Track";
import Report from "./component/Report";
import DriverAdmin from "./DriverLorry/component/Dashboard"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer Site */}
        <Route path="/" element={<RideCustomer />} />
        <Route path="/ride" element={<Ride />} />
        <Route path="/driveradmin" element={<DriverAdmin />} />


        {/* Admin Auth */}
        {/* <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/register" element={<Register />} /> */}

        {/* Admin Pages with Navbar */}
        <Route element={<ProtectedRoute />}>
         <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/register" element={<Register />} />
          <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/customer" element={<Customer />} />
          <Route path="/admin/lorry" element={<Driver />} />
          <Route path="/admin/tracking" element={<Track />} />
          <Route path="/admin/report" element={<Report />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;