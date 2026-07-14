'use client'

import { useState, use } from 'react'
import { submitPanen } from './actions'
import { MapPin, Navigation, Package, Weight } from 'lucide-react'

export default function LaporPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string, success?: string }>
}) {
  const unwrappedSearchParams = use(searchParams)
  const [koordinat, setKoordinat] = useState('')
  const [isLocating, setIsLocating] = useState(false)

  const getLocation = () => {
    setIsLocating(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setKoordinat(`${position.coords.latitude}, ${position.coords.longitude}`)
          setIsLocating(false)
        },
        () => {
          // Default to Semarang if failed
          setKoordinat("-7.0051, 110.4381")
          setIsLocating(false)
        }
      )
    } else {
      setKoordinat("-7.0051, 110.4381")
      setIsLocating(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-emerald-600 px-6 py-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">Form Lapor Panen</h2>
          <p className="text-emerald-100">Laporkan hasil panen Anda untuk dipetakan oleh sistem AI</p>
        </div>
        
        <div className="p-6 md:p-8">
          {unwrappedSearchParams?.success && (
            <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg flex items-center">
              <span className="font-semibold">{unwrappedSearchParams.success}</span>
            </div>
          )}
          {unwrappedSearchParams?.message && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 border border-red-200 rounded-lg flex items-center">
              <span className="font-semibold">{unwrappedSearchParams.message}</span>
            </div>
          )}

          <form action={submitPanen} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
                  <Package size={16} className="text-emerald-600 mr-2" />
                  Jenis Komoditas
                </label>
                <select name="komoditas" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option value="">Pilih Komoditas...</option>
                  <option value="Bawang Merah">Bawang Merah</option>
                  <option value="Cabai Merah">Cabai Merah</option>
                  <option value="Tomat">Tomat</option>
                  <option value="Bawang Putih">Bawang Putih</option>
                  <option value="Cabai Rawit">Cabai Rawit</option>
                  <option value="Wortel">Wortel</option>
                  <option value="Kubis">Kubis</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
                  <Weight size={16} className="text-emerald-600 mr-2" />
                  Estimasi Berat (Kg)
                </label>
                <input type="number" name="berat" required min="1" placeholder="Contoh: 500" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
                <MapPin size={16} className="text-emerald-600 mr-2" />
                Titik Koordinat Lahan
              </label>
              <div className="flex space-x-2">
                <input type="text" name="koordinat" required value={koordinat} onChange={(e) => setKoordinat(e.target.value)} placeholder="Latitude, Longitude (Klik tombol auto)" className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm" />
                <button type="button" onClick={getLocation} disabled={isLocating} className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 px-4 rounded-xl font-medium transition flex items-center justify-center whitespace-nowrap">
                  {isLocating ? 'Melacak...' : <><Navigation size={16} className="mr-2" /> Deteksi GPS</>}
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2 italic">*Sistem akan meminta izin lokasi perangkat Anda.</p>
            </div>

            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5">
              Simpan Data Laporan
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
