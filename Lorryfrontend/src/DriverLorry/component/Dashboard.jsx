

import { useState } from 'react'
import Sidebar from '../component/components/sidebar'
import MapSection from '../component/components/map-section'
import OfflineModal from '../component/components/offline-modal'

export default function Dashboard() {
  const [isOnline, setIsOnline] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        <MapSection />
        {!isOnline && <OfflineModal onGoOnline={() => setIsOnline(true)} />}
      </div>
    </div>
  )
}