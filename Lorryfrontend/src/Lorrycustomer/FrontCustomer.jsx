import React from "react";
import {
  Search,
  Bell,
  Shield,
  Zap,
  BadgeDollarSign,
  ArrowRight,
  Car,
  Globe,
} from "lucide-react";
import {Link} from "react-router-dom"

export default function LorryRideLanding() {
  return (
    <div className="bg-slate-100 min-h-screen">
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">
            LorryRide
          </h1>

          <div className="hidden md:flex gap-8">
            <a href="#" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
              Home
            </a>
            <Link to="/ride" className="text-gray-600 hover:text-black">
              Rides
            </Link>
            <a href="#" className="text-gray-600 hover:text-black">
              Safety
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-full w-72">
              <Search size={18} />
              <input
                type="text"
                placeholder="Where to?"
                className="bg-transparent outline-none ml-2 w-full"
              />
            </div>

            <Bell size={20} />
            <button className="text-sm font-medium">Help</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative  bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?q=80&w=1418&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        <div className="absolute inset-0 bg-white/75"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-6">
              <Shield size={16} />
              Trusted by 2M+ Daily Commuters
            </div>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Reliable rides for your{" "}
              <span className="text-blue-600">
                everyday journey.
              </span>
            </h1>

            <p className="text-gray-600 text-lg mb-8">
              Experience the future of urban mobility.
              LorryRide combines safety, speed, and comfort
              into one seamless platform.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/ride" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl flex items-center gap-2">
                Find a Ride
                <ArrowRight size={18} />
              </Link>

              <button className="bg-yellow-400 hover:bg-yellow-500 px-8 py-4 rounded-xl flex items-center gap-2">
                <Car size={18} />
                Drive with Us
              </button>
            </div>

            <div className="flex gap-12">
              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  4.9/5
                </h3>
                <p className="text-gray-500 text-sm">
                  User Rating
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  5 min
                </h3>
                <p className="text-gray-500 text-sm">
                  Avg Pickup
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Why choose LorryRide?
          </h2>
          <p className="text-gray-500 mt-3">
            Engineering reliability into every kilometer.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 border">
            <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Shield className="text-blue-600" />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Safety First
            </h3>

            <p className="text-gray-600">
              Real-time GPS tracking, incident response,
              and verified drivers.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border">
            <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Zap className="text-orange-600" />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Peak Efficiency
            </h3>

            <p className="text-gray-600">
              AI-powered routing minimizes wait times
              and avoids traffic.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border">
            <div className="bg-yellow-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <BadgeDollarSign className="text-yellow-600" />
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Transparent Pricing
            </h3>

            <p className="text-gray-600">
              No hidden fees. Know exactly what
              you’ll pay before your ride.
            </p>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Image Card */}
          <div
            className="rounded-3xl overflow-hidden min-h-5 bg-cover bg-center relative"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200')",
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-3xl font-bold mb-4">
                The Intelligence Behind Every Mile
              </h3>

              <p className="max-w-md mb-6">
                Our cloud-native infrastructure processes
                millions of data points every second.
              </p>

              <button className="bg-white text-black px-5 py-3 rounded-full">
                Explore Tech
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <div className="bg-slate-200 rounded-3xl p-8 h-64">
              <h3 className="text-3xl font-semibold mb-2">
                Economy to Luxury
              </h3>

              <p className="text-gray-600 mb-10">
                Select the perfect ride for any occasion.
              </p>

              <div className="flex flex-wrap gap-3">
                <button className="bg-white px-4 py-2 rounded-xl border">
                  SwiftEco
                </button>

                <button className="bg-white px-4 py-2 rounded-xl border">
                  SwiftLux
                </button>

                <button className="bg-white px-4 py-2 rounded-xl border">
                  SwiftXL
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-yellow-400 rounded-3xl h-60 flex flex-col justify-center items-center">
                <Zap size={42} />
                <p className="text-center mt-4">
                  100% EV Commitment
                  <br />
                  By 2030
                </p>
              </div>

              <div className="bg-blue-600 text-white rounded-3xl h-60 flex flex-col justify-center items-center">
                <h3 className="text-5xl font-bold">
                  24/7
                </h3>

                <p>Human Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-[40px] shadow-sm p-12 text-center">
          <p className="text-gray-500">
            Ready to move differently?
          </p>

          <h3 className="text-3xl font-bold mt-3 mb-6">
            Join millions of riders today
          </h3>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-black text-white px-6 py-4 rounded-xl">
              App Store
            </button>

            <button className="bg-black text-white px-6 py-4 rounded-xl">
              Google Play
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h4 className="font-bold text-blue-600">
              SwiftRide
            </h4>
            <p className="text-gray-500 text-sm">
              © 2024 SwiftRide Technologies.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-gray-600">
            <a href="#">Help Center</a>
            <a href="#">Safety Guidelines</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>

          <div>
            <Globe />
          </div>
        </div>
      </footer>
    </div>
  );
}