export default function ReportsSection() {
    
  return (
    <div id="reports" className="p-6">

      {/* Header */}
      <div className="mb-6">
        <div className="text-2xl font-bold text-slate-800">
          REPORTS & <span className="text-cyan-500">ANALYTICS</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

        {/* Card 1 */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-blue-500">
          <div className="text-sm text-slate-500">Total Distance (km)</div>
          <div className="text-2xl font-bold text-slate-800">84,210</div>
          <div className="text-xs text-slate-400">this month</div>
          <i className="fas fa-road absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-green-500">
          <div className="text-sm text-slate-500">Revenue (NPR)</div>
          <div className="text-2xl font-bold text-slate-800">₨ 2.4M</div>
          <div className="text-xs text-slate-400">+12% vs last month</div>
          <i className="fas fa-rupee-sign absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

        {/* Card 3 */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-yellow-500">
          <div className="text-sm text-slate-500">Fuel Cost (NPR)</div>
          <div className="text-2xl font-bold text-slate-800">₨ 680K</div>
          <div className="text-xs text-slate-400">avg 8.2 km/L</div>
          <i className="fas fa-gas-pump absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

        {/* Card 4 */}
        <div className="relative rounded-xl bg-white p-5 shadow-md border-l-4 border-orange-500">
          <div className="text-sm text-slate-500">On-Time Rate</div>
          <div className="text-2xl font-bold text-slate-800">91%</div>
          <div className="text-xs text-slate-400">delivery punctuality</div>
          <i className="fas fa-clock absolute right-4 top-4 text-slate-300 text-xl"></i>
        </div>

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Chart 1 */}
        <div className="rounded-xl bg-white p-5 shadow-md">
          <div className="mb-4 text-sm font-semibold text-slate-700">
            MONTHLY TRIPS
          </div>

          {/* Placeholder chart */}
          <div className="flex h-40 items-end gap-2">
            {[40, 70, 55, 90, 60, 80].map((h, i) => (
              <div
                key={i}
                className="w-6 rounded-t bg-cyan-400"
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
        </div>

        {/* Chart 2 */}
        <div className="rounded-xl bg-white p-5 shadow-md">
          <div className="mb-4 text-sm font-semibold text-slate-700">
            FLEET UTILIZATION (%)
          </div>

          {/* Placeholder chart */}
          <div className="flex h-40 items-end gap-2">
            {[60, 80, 45, 70, 90, 65].map((h, i) => (
              <div
                key={i}
                className="w-6 rounded-t bg-green-400"
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}