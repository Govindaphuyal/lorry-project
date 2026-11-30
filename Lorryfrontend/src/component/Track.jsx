import React, { useState } from "react";
import Map from "./Map";
export default function Track() {
  const [selectedTruck, setSelectedTruck] = useState(null);

  return (
    <div id="tracking" className="p-6">

      {/* Title */}
      <div className="mb-6 text-2xl font-bold text-slate-800">
        LIVE <span className="text-cyan-500">TRACKING</span>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* MAP SECTION */}
        <div className="lg:col-span-2 rounded-xl bg-slate-900 p-4 shadow-md">
<Map/>
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center gap-4 text-slate-200">

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500"></span>
              <span className="text-sm font-semibold">LIVE</span>
            </div>

            <h3 className="text-lg font-semibold">NEPAL FLEET MAP</h3>

            <div className="ml-auto flex flex-wrap gap-3 text-xs">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                In Transit
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                Active
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-red-500"></span>
                Maintenance
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-slate-400"></span>
                Idle
              </div>
            </div>
          </div>

          {/* MAP (SVG placeholder) */}
          <div className="relative rounded-lg bg-slate-800 p-2">

            <svg
              viewBox="0 0 900 480"
              className=" w-full"
            >
              <line x1="50" y1="200" x2="850" y2="200" stroke="#2d3152" />
              <line x1="450" y1="40" x2="450" y2="440" stroke="#2d3152" />

              <circle cx="200" cy="200" r="6" fill="#f5a623" />
              <circle cx="450" cy="140" r="6" fill="#2ecc71" />
              <circle cx="700" cy="260" r="6" fill="#e74c3c" />

              <text x="210" y="190" fill="#8b91b0" fontSize="11">
                Kathmandu
              </text>
              <text x="460" y="130" fill="#8b91b0" fontSize="11">
                Pokhara
              </text>
              <text x="710" y="250" fill="#8b91b0" fontSize="11">
                Biratnagar
              </text>
            </svg>

            {/* Tooltip (dynamic) */}
            {selectedTruck && (
              <div className="absolute top-4 right-4 w-64 rounded-lg bg-slate-900 p-3 text-sm text-white shadow-lg">
                <div className="mb-2 font-bold">
                    0
                  {/* {selectedTruck.reg} */}
                </div>

                {/* <div className="space-y-1 text-xs text-slate-300">
                  <div>Driver: {selectedTruck.driver}</div>
                  <div>Route: {selectedTruck.route}</div>
                  <div>Load: {selectedTruck.load}</div>
                  <div>Speed: {selectedTruck.speed} km/h</div>
                  <div>Progress: {selectedTruck.progress}%</div>
                  <div>ETA: {selectedTruck.eta}</div>
                </div> */}
              </div>
            )}
          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="rounded-xl bg-white p-4 shadow-md">

          <div className="mb-4 text-lg font-semibold text-slate-700">
            IN TRANSIT <span className="text-cyan-500">
                {/* {trucks.length} */}0
                </span>
          </div>

          {/* <div className="space-y-3">
            {trucks.length === 0 ? (
              <p className="text-sm text-slate-400">No active trucks</p>
            ) : (
              trucks.map((truck, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedTruck(truck)}
                  className="cursor-pointer rounded-lg border p-3 hover:bg-slate-50"
                >
                  <div className="font-semibold text-slate-800">
                    {truck.reg}
                  </div>
                  <div className="text-xs text-slate-500">
                    {truck.driver} • {truck.route}
                  </div>
                </div>
              ))
            )}
          </div> */}

        </div>
      </div>

      {/* TABLE */}
      <div className="mt-6 rounded-xl bg-white p-4 shadow-md">

        <h3 className="mb-4 text-lg font-semibold text-slate-700">
          LORRIES IN TRANSIT
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            <thead>
              <tr className="border-b bg-slate-100 text-left text-slate-700">
                <th className="p-3">Lorry</th>
                <th className="p-3">Driver</th>
                <th className="p-3">From</th>
                <th className="p-3">To</th>
                <th className="p-3">Load</th>
                <th className="p-3">Progress</th>
                <th className="p-3">Speed</th>
                <th className="p-3">ETA</th>
              </tr>
            </thead>

            {/* <tbody>
              {tracking.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-4 text-center text-slate-400">
                    No tracking data
                  </td>
                </tr>
              ) : (
                tracking.map((item, i) => (
                  <tr key={i} className="border-b hover:bg-slate-50">

                    <td className="p-3">{item.lorry}</td>
                    <td className="p-3">{item.driver}</td>
                    <td className="p-3">{item.from}</td>
                    <td className="p-3">{item.to}</td>
                    <td className="p-3">{item.load}</td>
                    <td className="p-3">{item.progress}%</td>
                    <td className="p-3">{item.speed} km/h</td>
                    <td className="p-3">{item.eta}</td>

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