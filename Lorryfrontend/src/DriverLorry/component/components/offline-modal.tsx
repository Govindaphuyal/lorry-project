
import { WifiOff } from 'lucide-react'

interface OfflineModalProps {
  onGoOnline: () => void
}

export default function OfflineModal({ onGoOnline }: OfflineModalProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 shadow-xl">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gray-100 rounded-full">
            <WifiOff size={48} className="text-gray-700" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-3">
          You are Offline
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-center mb-8">
          Go online to start receiving ride requests in your current area.
        </p>

        {/* Button */}
        <button
          onClick={onGoOnline}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-full hover:bg-blue-700 transition"
        >
          GO ONLINE
        </button>
      </div>
    </div>
  )
}
