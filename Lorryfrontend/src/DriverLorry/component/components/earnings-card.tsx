import { Star } from 'lucide-react'

export default function EarningsCard() {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
      {/* Header */}
      <div className="text-sm font-semibold text-blue-100 mb-4">TODAY&apos;S EARNINGS</div>

      {/* Amount */}
      <div className="text-4xl font-bold mb-6">$142.50</div>

      {/* Stats Row */}
      <div className="flex justify-between">
        <div>
          <div className="text-blue-100 text-sm mb-1">Rides</div>
          <div className="text-2xl font-bold">12</div>
        </div>
        <div>
          <div className="text-blue-100 text-sm mb-1">Rating</div>
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-300 text-yellow-300" />
            <span className="text-2xl font-bold">4.95</span>
          </div>
        </div>
      </div>
    </div>
  )
}
