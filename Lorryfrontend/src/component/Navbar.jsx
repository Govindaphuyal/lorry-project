import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
    const navigate = useNavigate();

 const handleLogout = () => {
    // Remove token and user data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to login page
    navigate("/admin/login");
  };
  const linkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 transition duration-200 ${
      isActive
        ? "bg-cyan-500 text-white"
        : "text-slate-200 hover:bg-slate-800"
    }`;

  return (
    <header className="bg-slate-900 shadow-lg">
      <div className="flex items-center justify-between px-4 py-4 md:px-6">
        
        {/* Logo */}
        <div className="text-xl font-bold tracking-wide text-white sm:text-2xl">
          Lorry<span className="text-cyan-400">Drive</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 lg:flex">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/customer" className={linkClass}>
            Customer
          </NavLink>

          <NavLink to="/admin/lorry" className={linkClass}>
            Drivers
          </NavLink>
          <NavLink to="/admin/tracking" className={linkClass}>
            Live Tracking
          </NavLink>

          <NavLink to="/admin/report" className={linkClass}>
            Reports
          </NavLink>
          
        </nav>

        {/* Right Section */}
        <div className="hidden items-center lg:flex">
          <div className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200">
            {new Date().toLocaleDateString()}
          </div>
        </div>
<button
      onClick={handleLogout}
      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
    >
      Logout
    </button>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white hover:bg-slate-800 lg:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      {open && (
        <div className="border-t border-slate-800 bg-slate-900 lg:hidden">
          <nav className="flex flex-col gap-2 px-4 py-4">
            
            <NavLink
              to="/"
              end
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/customers"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Customer
            </NavLink>

            <NavLink
              to="/drivers"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Drivers
            </NavLink>

            <NavLink
              to="/shipments"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Shipments
            </NavLink>

            <NavLink
              to="/tracking"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Live Tracking
            </NavLink>

            <NavLink
              to="/reports"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Reports
            </NavLink>

            {/* Date */}
            <div className="mt-3 rounded-full bg-slate-800 px-4 py-2 text-center text-sm text-slate-200">
              {new Date().toLocaleDateString()}
            </div>
           
          </nav>
        </div>
      )}
    </header>
  );
}