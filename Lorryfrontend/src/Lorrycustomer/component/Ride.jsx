import React from "react";
import {
  Bell,
  HelpCircle,
  MapPin,
  User,
  Phone,
  FileText,
  Navigation,
  LocateFixed,
  Plus,
  Minus,
  X,
} from "lucide-react";

const SwiftRideUI = () => {
  const rides = [
    {
      id: 1,
      name: "Swift Economy",
      seats: 4,
      time: "2 min away",
      price: "$14.20",
      fastest: true,
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200",
    },
    {
      id: 2,
      name: "Swift Comfort",
      seats: 4,
      time: "5 min away",
      price: "$18.50",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200",
    },
    {
      id: 3,
      name: "Swift XL",
      seats: 6,
      time: "8 min away",
      price: "$26.00",
      image:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200",
    },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-100 text-sm font-medium">
      {/* Header */}
      <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <h1 className="text-2xl font-bold text-blue-700">
            LorryRide
          </h1>

          <nav className="flex items-center gap-8 text-sm">
            <button className="text-blue-700 border-b-2 border-blue-700 pb-1">
              Book
            </button>
            <button className="text-gray-700">My Rides</button>
            <button className="text-gray-700">Promos</button>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <Bell size={15} />

          <div className="flex items-center gap-1">
            <HelpCircle size={15} />
            <span>Help</span>
          </div>

          <img
            src="https://i.pravatar.cc/100"
            alt=""
            className="w-10 h-10 rounded-full border border-blue-600"
          />
        </div>
      </header>

      {/* Main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className=" bg-white border-r p-6 overflow-y-auto">
          <h2 className="text-2xl font-semibold mb-5">
            Where to?
          </h2>

          {/* Pickup */}
          <div className="border rounded-xl p-4 mb-3">
            <div className="flex gap-4">
              <div className="w-5 h-5 border-[3px] border-blue-600 rounded-full mt-1" />

              <div>
                <p className="text-xs text-gray-500">
                  Pickup location
                </p>

                <p className="text-base text-gray-800">
                  123 Market St, San Francisco
                </p>
              </div>
            </div>
          </div>

          {/* Destination */}
          <div className="border rounded-xl p-4">
            <div className="flex gap-4">
              <div className="w-5 h-5 border-[3px] border-yellow-700 mt-1" />

              <div>
                <p className="text-xs text-gray-500">
                  Destination
                </p>

                <p className="text-base text-gray-400">
                  Enter destination
                </p>
              </div>
            </div>
          </div>

          {/* Ride Selection */}
          <h3 className="mt-6 mb-3 text-xs tracking-wider text-gray-500">
            CHOOSE A RIDE
          </h3>

          <div className="space-y-3">
            {rides.map((ride, index) => (
              <div
                key={ride.id}
                className={`rounded-xl p-4 flex items-center justify-between bg-gray-50 border ${
                  index === 0
                    ? "border-blue-600"
                    : "border-gray-200"
                }`}
              >
                <div className="flex gap-3">
                  <img
                    src={ride.image}
                    alt={ride.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />

                  <div>
                    <h4 className="text-sm font-medium">
                      {ride.name}
                    </h4>

                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <User size={12} />
                      <span>
                        {ride.seats} • {ride.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold">
                    {ride.price}
                  </p>

                  {ride.fastest && (
                    <p className="text-xs text-blue-600">
                      Fastest
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Payment */}
          <div className="border-t mt-6 pt-5">
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm">
                💳 Visa •••• 4242
              </span>

              <button className="text-blue-600 text-sm">
                Apply Coupon
              </button>
            </div>

            <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl text-base transition">
              Request LorryRide
            </button>
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 relative">
          {/* Background Map */}
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2070"
            alt="map"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20" />

          {/* Pickup Marker */}
          <div className="absolute left-[28%] top-[55%]">
            <div className="bg-blue-600 text-white p-2 rounded-full shadow-lg">
              <MapPin size={18} />
            </div>

            <div className="mt-2 bg-white px-3 py-1 rounded-lg shadow text-xs">
              Pickup: 123 Market St
            </div>
          </div>

          {/* Destination Marker */}
          <div className="absolute left-[53%] top-[48%]">
            <div className="bg-yellow-400 p-2 rounded-full shadow-lg">
              <Navigation size={18} />
            </div>

            <div className="mt-2 bg-white px-3 py-1 rounded-lg shadow text-xs">
              Dest: Ferry Building
            </div>
          </div>

          {/* Live Tracking Card */}
          <div className="absolute top-4 right-4 bg-white w-[320px] rounded-3xl p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="bg-yellow-400 px-3 py-1 rounded-full text-[10px] tracking-wide">
                LIVE TRACKING
              </span>

              <X size={18} className="cursor-pointer" />
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="flex gap-3">
                <img
                  src="https://i.pravatar.cc/80"
                  alt=""
                  className="w-12 h-12 rounded-full"
                />

                <div>
                  <h4 className="text-sm font-semibold">
                    Alex Martinez
                  </h4>

                  <p className="text-xs text-gray-500">
                    Toyota Camry • 4.9 ★
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                  <FileText size={16} />
                </button>

                <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                  <Phone size={16} />
                </button>
              </div>
            </div>

            <div className="mt-4 bg-gray-100 rounded-xl px-3 py-3 text-xs text-gray-600 animate-pulse">
              🔄 Updating real-time traffic data...
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute right-5 bottom-16 flex flex-col gap-3">
            <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
              <LocateFixed size={18} />
            </button>

            <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
              <Plus size={18} />
            </button>

            <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
              <Minus size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="h-12 bg-white border-t px-6 flex items-center justify-between text-xs text-gray-600">
        <p>
          © 2024 LorryRide Technologies. All rights reserved.
        </p>

        <div className="flex gap-6">
          <button>Safety Guidelines</button>
          <button>Privacy Policy</button>
          <button>Terms</button>
        </div>
      </footer>
    </div>
  );
};

export default SwiftRideUI;