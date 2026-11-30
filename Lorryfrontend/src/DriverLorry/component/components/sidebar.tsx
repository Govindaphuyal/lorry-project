import { Settings, HelpCircle, Clock } from 'lucide-react'
import EarningsCard from './earnings-card'
import RecentTrips from './recent-trips'

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">SwiftRide</h1>
      </div>

      {/* Earnings Card */}
      <div className="px-6 py-6">
        <EarningsCard />
      </div>

      {/* Recent Trips */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <RecentTrips />
      </div>

      {/* Footer */}
      <div className="px-6 py-6 border-t border-gray-200 space-y-4">
        <button className="w-full flex items-center gap-3 text-gray-700 hover:text-gray-900 py-2">
          <HelpCircle size={20} />
          <span>Help Center</span>
        </button>
        <button className="w-full flex items-center gap-3 text-gray-700 hover:text-gray-900 py-2">
          <Settings size={20} />
          <span>Preferences</span>
        </button>
      </div>
    </aside>
  )
}
