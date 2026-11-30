import { Clock, MapPin } from 'lucide-react'

interface Trip {
  id: string
  name: string
  time: string
  distance: string
  earnings: string
}

const trips: Trip[] = [
  {
    id: '1',
    name: 'Airport Express',
    time: '14:20',
    distance: '12.4 miles',
    earnings: '+$34.20',
  },
  {
    id: '2',
    name: 'Downtown Hub',
    time: '13:05',
    distance: '3.1 miles',
    earnings: '+$8.50',
  },
]

export default function RecentTrips() {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-4">RECENT TRIPS</h3>
      <div className="space-y-3">
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="bg-gray-100 rounded-lg p-4 hover:bg-gray-200 transition"
          >
            <div className="flex items-start gap-3">
              <div className="bg-gray-300 rounded-lg p-2 flex-shrink-0">
                <Clock size={18} className="text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 mb-1">{trip.name}</h4>
                <p className="text-sm text-gray-600">
                  {trip.time} • {trip.distance}
                </p>
              </div>
              <div className="text-green-600 font-semibold whitespace-nowrap">{trip.earnings}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
