import React, { useState, useEffect,useContext} from "react";
import axios from "axios";
import { DriverContext  } from '../context/DriverContext'
export default function DriversSection() {
  const {drivers, setDrivers}=useContext(DriverContext)
  const [modelOpen, setModelOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    licenseNo: "",
    phone: "",
    experience: "",
    deliveries: 0,
    status: "Active",
  });

  const handleModelOpen = () => {
    setModelOpen(!modelOpen);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "deliveries"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const fetchDrivers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/driver");

      // Expected response:
      // { message: "...", data: [...] }

      setDrivers(res.data.data || []);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
     console.log(form)
    try {
      await axios.post("http://localhost:5000/lorry",{
        form:form
      });

      alert("Driver Saved Successfully!");

      await fetchDrivers();

      setForm({
        name: "",
        licenseNo: "",
        phone: "",
        experience: "",
        assignedLorry: "",
        deliveries: 0,
        status: "Active",
      });

      setModelOpen(false);
    } catch (err) {
      console.error(err);
      alert("Error saving driver");
    }
  };

  const filteredDrivers = drivers.filter((driver) => {
    const searchText = search.toLowerCase();

    return (
      driver.name?.toLowerCase().includes(searchText) ||
      driver.phone?.toLowerCase().includes(searchText) ||
      driver.licenseNo?.toLowerCase().includes(searchText) ||
      driver.assignedLorry?.toLowerCase().includes(searchText)
    );
  });

  return (
    <>
      <div id="drivers" className="p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-2xl font-bold text-slate-800">
            DRIVER <span className="text-cyan-500">MANAGEMENT</span>
          </div>

          <button
            className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600"
            onClick={handleModelOpen}
          >
            + Add Driver
          </button>
        </div>

        {/* Table Card */}
        <div className="rounded-xl bg-white p-4 shadow-md">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-700">
              ALL DRIVERS
            </h3>

            <input
              type="text"
              placeholder="Search drivers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-64 rounded-lg border px-3 py-2 text-sm outline-none focus:border-cyan-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b bg-slate-100 text-left text-slate-700">
                  <th className="p-3">Name</th>
                  <th className="p-3">License No.</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Experience</th>
                  <th className="p-3">Assigned Lorry</th>
                  <th className="p-3">Deliveries</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((item) => (
                    <tr
                      key={item._id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="p-3">{item.name}</td>
                      <td className="p-3">{item.licenseNo}</td>
                      <td className="p-3">{item.phone}</td>
                      <td className="p-3">{item.experience}</td>
                      <td className="p-3">{item.assignedLorry}</td>
                      <td className="p-3">{item.deliveries}</td>
                      <td className="p-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            item.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : item.status === "On Trip"
                              ? "bg-blue-100 text-blue-700"
                              : item.status === "Maintenance"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="p-3">
                        <button className="mr-2 text-blue-500 hover:underline">
                          Edit
                        </button>

                        <button className="text-red-500 hover:underline">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      className="p-4 text-center text-gray-500"
                    >
                      No Drivers Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative w-full max-w-4xl rounded-xl bg-white p-6 shadow-lg">
            <button
              onClick={handleModelOpen}
              className="absolute right-4 top-4 text-2xl text-gray-500 hover:text-red-500"
            >
              ×
            </button>

            <h2 className="mb-4 text-2xl font-bold">Add Driver</h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Driver Name"
                className="rounded border p-2"
                required
              />

              <input
                type="text"
                name="licenseNo"
                value={form.licenseNo}
                onChange={handleChange}
                placeholder="License Number"
                className="rounded border p-2"
                required
              />

              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="rounded border p-2"
                required
              />

              <input
                type="text"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="Experience (Years)"
                className="rounded border p-2"
              />

              

              <input
                type="number"
                name="deliveries"
                value={form.deliveries}
                onChange={handleChange}
                placeholder="Deliveries"
                className="rounded border p-2"
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="rounded border p-2"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="On Trip">On Trip</option>
                <option value="Maintenance">Maintenance</option>
              </select>

              <button
                type="submit"
                className="col-span-full rounded bg-cyan-500 p-3 text-white hover:bg-cyan-600"
              >
                Save Driver
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}