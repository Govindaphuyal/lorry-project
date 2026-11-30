import { useState, useEffect } from "react";
import axios from "axios";

export default function Customer() {
  const [customers, setCustomers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    from: "",
    to: "",
  });

  const [openmodel, setOpenModel] = useState(false);

  // ✅ safer toggle
  const toggleModal = () => {
    setOpenModel((prev) => !prev);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/customer",
        formData
      );

      console.log("Saved:", res.data);
      alert("Customer Saved Successfully!");

      setOpenModel(false);

      setFormData({
        name: "",
        email: "",
        phone: "",
        from: "",
        to: "",
      });

      fetchData();
    } catch (err) {
      console.log(err);
       setOpenModel(false);

      
    }
  }

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user");

      setCustomers(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="p-6">
        {/* HEADER */}
        <div className="flex justify-between mb-6">
          <h1 className="text-2xl font-bold">
            Customer <span className="text-cyan-500">MANAGEMENT</span>
          </h1>

          <button
            onClick={toggleModal}
            className="bg-cyan-500 text-white px-4 py-2 rounded"
          >
            Add Customer
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white shadow p-4 rounded">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Phone</th>
                <th className="p-2">From</th>
                <th className="p-2">To</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-gray-400">
                    No customers found
                  </td>
                </tr>
              ) : (
                customers.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2">{item.name}</td>
                    <td className="p-2">{item.email}</td>
                    <td className="p-2">{item.phone}</td>
                    <td className="p-2">{item.from}</td>
                    <td className="p-2">{item.to}</td>
                    <td className="p-2">
                      <button className="text-blue-500 mr-2">Edit</button>
                      <button className="text-red-500">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* MODAL */}
        {openmodel && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg  relative">
              
              {/* CLOSE BUTTON */}
              <button
                onClick={toggleModal}
                className="absolute right-3 top-2 text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>

              <h2 className="text-xl font-bold mb-4 text-center">
                Add Customer
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full border p-2 rounded"
                />

                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full border p-2 rounded"
                />

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="w-full border p-2 rounded"
                />

                <input
                  name="from"
                  value={formData.from}
                  onChange={handleChange}
                  placeholder="From"
                  className="w-full border p-2 rounded"
                />

                <input
                  name="to"
                  value={formData.to}
                  onChange={handleChange}
                  placeholder="To"
                  className="w-full border p-2 rounded"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white p-2 rounded"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}