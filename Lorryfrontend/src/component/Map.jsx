import { useEffect, useRef, useState, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  Truck,
  Compass,
  MapPin,
  Gauge,
  Fuel,
  Navigation,
  Play,
  Pause,
  RotateCcw,
  Radio,
  Moon,
  Sun,
  Activity,
  Layers,
  Settings,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Map as MapIcon,
} from "lucide-react";

// MAP THEMES
const MAP_THEMES = {
  silver: "https://{s}.tile.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
  midnight: "https://{s}.tile.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  satellite:
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
};

// SAMPLE DATA (replace with your real data file)
const ROUTE_PRESETS = [
  {
    id: "route-1",
    name: "Alpine Route",
    origin: "A",
    destination: "B",
    totalDistanceKm: 120,
    coordinates: [
      [27.7, 85.3],
      [27.71, 85.31],
      [27.72, 85.32],
    ],
    waypoints: [
      { name: "Start", index: 0 },
      { name: "Mid", index: 1 },
      { name: "End", index: 2 },
    ],
  },
];

const CARGO_PRESETS = [
  { id: "timber", name: "Timber", icon: "🪵", weight: "10T", color: "#34d399" },
  { id: "tanker", name: "Tanker", icon: "⛽", weight: "20T", color: "#f59e0b" },
];

export default function Mpp() {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const pathRef = useRef(null);
  const mapContainerRef = useRef(null);

  const [selectedRouteId, setSelectedRouteId] = useState("route-1");
  const [activeCargoId, setActiveCargoId] = useState("timber");

  const [mapTheme, setMapTheme] = useState("midnight");
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [speedMultiplier, setSpeedMultiplier] = useState(3);

  const [fuel, setFuel] = useState(100);
  const [logs, setLogs] = useState([]);

  const currentRoute = useMemo(() => {
    return ROUTE_PRESETS.find((r) => r.id === selectedRouteId);
  }, [selectedRouteId]);

  const activeCargo = useMemo(() => {
    return CARGO_PRESETS.find((c) => c.id === activeCargoId);
  }, [activeCargoId]);

  // INIT MAP
  useEffect(() => {
    if (!mapContainerRef.current) return;

    mapRef.current = L.map(mapContainerRef.current).setView([27.7, 85.3], 13);

    L.tileLayer(MAP_THEMES[mapTheme]).addTo(mapRef.current);

    pathRef.current = L.polyline([], { color: "blue" }).addTo(mapRef.current);

    return () => mapRef.current.remove();
  }, []);

  // UPDATE MAP THEME
  useEffect(() => {
    if (!mapRef.current) return;

    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        mapRef.current.removeLayer(layer);
      }
    });

    L.tileLayer(MAP_THEMES[mapTheme]).addTo(mapRef.current);
  }, [mapTheme]);

  // SIMULATION LOOP
  useEffect(() => {
    if (!isPlaying) return;

    const id = requestAnimationFrame(function loop() {
      setProgress((p) => {
        const next = p + 0.002 * speedMultiplier;
        if (next >= 1) return 0;
        return next;
      });

      requestAnimationFrame(loop);
    });

    return () => cancelAnimationFrame(id);
  }, [isPlaying, speedMultiplier]);

  // MOVE MARKER
  useEffect(() => {
    if (!mapRef.current || !currentRoute) return;

    const coords = currentRoute.coordinates;
    const index = Math.floor(progress * (coords.length - 1));

    const pos = coords[index];
    if (!pos) return;

    if (!markerRef.current) {
      markerRef.current = L.marker(pos).addTo(mapRef.current);
    } else {
      markerRef.current.setLatLng(pos);
    }

    mapRef.current.panTo(pos);

    pathRef.current.setLatLngs(coords.slice(0, index + 1));
  }, [progress, currentRoute]);

  return (
    <div className="w-full h-screen relative">
      {/* MAP */}
      <div ref={mapContainerRef} className="absolute inset-0" />

      {/* TOP BAR */}
      <div className="absolute top-4 left-4 bg-black/70 text-white p-2 rounded">
        🚛 Live Lorry Tracker
      </div>

      {/* CONTROLS */}
      <div className="absolute right-4 top-4 bg-black/70 text-white p-3 rounded space-y-2">
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? "Pause" : "Play"}
        </button>

        <button onClick={() => setProgress(0)}>Reset</button>

        <button onClick={() => setMapTheme("midnight")}>Dark</button>
        <button onClick={() => setMapTheme("silver")}>Light</button>

        <div>
          Speed
          <input
            type="range"
            min="1"
            max="10"
            value={speedMultiplier}
            onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
          />
        </div>

        <div>Fuel: {fuel}%</div>
      </div>
    </div>
  );
}