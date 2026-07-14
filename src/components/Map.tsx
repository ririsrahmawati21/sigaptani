'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix missing marker icons in leaflet with Next.js/Webpack
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

export default function Map({ data }: { data: any[] }) {
  useEffect(() => {
    // Leaflet specific client side fixes if any
  }, [])

  return (
    <MapContainer 
      center={[-7.0051, 110.4381]} // Semarang
      zoom={11} 
      style={{ height: '100%', width: '100%', zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {data?.map((item: any) => {
        if (!item.koordinat) return null;
        const coords = item.koordinat.split(',').map((c: string) => parseFloat(c.trim()));
        if (coords.length !== 2 || isNaN(coords[0]) || isNaN(coords[1])) return null;

        return (
          <Marker position={[coords[0], coords[1]] as [number, number]} icon={icon} key={item.id}>
            <Popup>
              <div className="font-sans">
                <h3 className="font-bold text-emerald-700">{item.komoditas}</h3>
                <p className="text-sm m-0">Berat: <strong>{item.berat} Kg</strong></p>
                <p className="text-xs text-slate-500 m-0 mt-1">Tanggal: {item.tanggal}</p>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
