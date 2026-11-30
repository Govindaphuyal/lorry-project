
import { Search, Bell, MapPin } from 'lucide-react'
import { useState } from 'react'

export default function MapSection() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="relative flex-1 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search destination..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="absolute right-2 bg-blue-600 text-white p-2.5 rounded-full hover:bg-blue-700">
              <MapPin size={20} />
            </button>
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 ml-6">
          <button className="text-gray-600 hover:text-gray-900">
            <Bell size={24} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500" />
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 bg-gradient-to-br from-blue-100 via-gray-100 to-gray-200 relative overflow-hidden">
        {/* Decorative map lines */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <path
              d="M 0 300 Q 250 200, 500 250 T 1000 300"
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 0 500 Q 250 400, 500 450 T 1000 500"
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 0 700 Q 250 600, 500 650 T 1000 700"
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* Yellow trip marker */}
        <div className="absolute top-40 left-1/2 w-12 h-12 bg-yellow-400 rounded-lg opacity-60 -translate-x-1/2" />
      </div>
    </div>
  )
}
