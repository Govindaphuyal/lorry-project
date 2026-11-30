export default function Dashboard() {
  return (
    <div id="dashboard" className="p-6">

      {/* Header */}
      <div className="mb-6">
        <div className="text-2xl font-bold text-slate-800">
          OPERATIONS <span className="text-cyan-500">DASHBOARD</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

        {/* Total Lorries */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-yellow-500">
          <div className="text-sm text-slate-500">Total Lorries</div>
          <div className="text-2xl font-bold text-slate-800">
            0
          </div>
          <div className="text-xs text-slate-400">in fleet</div>
          <i className="fas fa-truck absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

        {/* In Transit */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-blue-500">
          <div className="text-sm text-slate-500">In Transit</div>
          <div className="text-2xl font-bold text-slate-800">
            0
          </div>
          <div className="text-xs text-slate-400">active deliveries</div>
          <i className="fas fa-route absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

        {/* Active Shipments */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-green-500">
          <div className="text-sm text-slate-500">Active Shipments</div>
          <div className="text-2xl font-bold text-slate-800">
            0
          </div>
          <div className="text-xs text-slate-400">total orders</div>
          <i className="fas fa-box absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

        {/* Maintenance */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-red-500">
          <div className="text-sm text-slate-500">Maintenance</div>
          <div className="text-2xl font-bold text-slate-800">
            0
          </div>
          <div className="text-xs text-slate-400 flex items-center gap-2">
            needs service
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
          </div>
          <i className="fas fa-wrench absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

      </div>

      {/* Charts Section */}
      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Deliveries Chart */}
        <div className="rounded-xl bg-white p-5 shadow-md">
          <div className="mb-4 text-sm font-semibold text-slate-700">
            DELIVERIES — LAST 7 DAYS
          </div>

          {/* <div className="flex h-40 items-end gap-2">
            {(deliveries.length ? deliveries : [40, 60, 30, 80, 50, 70, 90]).map(
              (h, i) => (
                <div
                  key={i}
                  className="w-6 rounded-t bg-cyan-400"
                  style={{ height: `${h}%` }}
                />
              )
            )}
          </div> */}
        </div>

        {/* Fuel List */}
        <div className="rounded-xl bg-white p-5 shadow-md">
          <div className="mb-4 text-sm font-semibold text-slate-700">
            FUEL CONSUMPTION (L) — TOP LORRIES
          </div>

          {/* <div className="space-y-2">
            {(fuelData.length ? fuelData : []).length === 0 ? (
              <div className="text-sm text-slate-400">No fuel data</div>
            ) : (
              fuelData.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-slate-50 p-2"
                >
                  <span className="text-slate-700">{item.lorry}</span>
                  <span className="font-semibold text-slate-800">
                    {item.liters} L
                  </span>
                </div>
              ))
            )}
          </div>
        </div> */}

      </div>

      {/* Recent Shipments Table */}
      <div className="rounded-xl bg-white p-4 shadow-md">

        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-700">
            RECENT SHIPMENTS
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">

            <thead>
              <tr className="border-b bg-slate-100 text-left text-slate-700">
                <th className="p-3">Shipment ID</th>
                <th className="p-3">Route</th>
                <th className="p-3">Driver</th>
                <th className="p-3">Lorry</th>
                <th className="p-3">Weight</th>
                <th className="p-3">Status</th>
                <th className="p-3">ETA</th>
              </tr>
            </thead>

            {/* <tbody>
              {recentShipments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-4 text-center text-slate-400">
                    No recent shipments
                  </td>
                </tr>
              ) : (
                recentShipments.map((item, i) => (
                  <tr key={i} className="border-b hover:bg-slate-50">

                    <td className="p-3">{item.id}</td>
                    <td className="p-3">{item.route}</td>
                    <td className="p-3">{item.driver}</td>
                    <td className="p-3">{item.lorry}</td>
                    <td className="p-3">{item.weight}</td>
                    <td className="p-3">{item.status}</td>
                    <td className="p-3">{item.eta}</td>

                  </tr>
                ))
              )}
            </tbody> */}

          </table>
        </div>

      </div>
    </div>
        </div>

  );
}