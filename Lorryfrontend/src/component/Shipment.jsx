export default function Shipment() {
  return (
    <div id="shipments" className="p-6">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="text-2xl font-bold text-slate-800">
          SHIPMENT <span className="text-cyan-500">ORDERS</span>
        </div>

        <button
          className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600"
        >
          <i className="fas fa-plus"></i>
          New Shipment
        </button>
      </div>

      {/* Table Card */}
      <div className="rounded-xl bg-white p-4 shadow-md">

        {/* Table Header */}
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-700">
            ALL SHIPMENTS
          </h3>

          <input
            type="text"
            placeholder="Search shipments..."
            onChange={(e) => filterTable("shipment-body", e.target.value)}
            className="w-64 rounded-lg border px-3 py-2 text-sm outline-none focus:border-cyan-500"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">

            <thead>
              <tr className="border-b bg-slate-100 text-left text-slate-700">
                <th className="p-3">ID</th>
                <th className="p-3">Origin</th>
                <th className="p-3">Destination</th>
                <th className="p-3">Goods</th>
                <th className="p-3">Weight (T)</th>
                <th className="p-3">Lorry</th>
                <th className="p-3">Driver</th>
                <th className="p-3">Status</th>
                <th className="p-3">ETA</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            {/* <tbody id="shipment-body">
              {shipments.length === 0 ? (
                <tr>
                  <td colSpan="10" className="p-4 text-center text-slate-400">
                    No shipments found
                  </td>
                </tr>
              ) : (
                shipments.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-slate-50">

                    <td className="p-3">{item.id}</td>
                    <td className="p-3">{item.origin}</td>
                    <td className="p-3">{item.destination}</td>
                    <td className="p-3">{item.goods}</td>
                    <td className="p-3">{item.weight}</td>
                    <td className="p-3">{item.lorry}</td>
                    <td className="p-3">{item.driver}</td>
                    <td className="p-3">{item.status}</td>
                    <td className="p-3">{item.eta}</td>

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
              )}
            </tbody> */}

          </table>
        </div>
      </div>
    </div>
  );
}