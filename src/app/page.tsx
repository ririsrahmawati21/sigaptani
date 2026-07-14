import { createClient } from '@/utils/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'
import { Package, TrendingDown, TrendingUp, AlertTriangle, ShieldCheck, Map as MapIcon } from 'lucide-react'
import DynamicMap from '@/components/DynamicMap'

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const supabaseAdmin = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: panenData, error } = await supabaseAdmin
    .from('laporan_panen')
    .select('*')
    .order('created_at', { ascending: false })

  const panenList = panenData || []
  const totalPasokan = panenList.reduce((sum, item) => sum + item.berat, 0)
  
  // Basic status logic based on totalPasokan
  const threshold = 5000;
  let statusText = "Stabil";
  let statusColor = "text-emerald-600";
  let statusBg = "bg-emerald-50";
  let StatusIcon = ShieldCheck;

  if (totalPasokan > threshold) {
    statusText = "Over-supply (Waspada Harga Anjlok)";
    statusColor = "text-red-600";
    statusBg = "bg-red-50";
    StatusIcon = TrendingDown;
  } else if (totalPasokan < 1000 && totalPasokan > 0) {
    statusText = "Kekurangan Pasokan (Harga Naik)";
    statusColor = "text-amber-600";
    statusBg = "bg-amber-50";
    StatusIcon = TrendingUp;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard Pemantauan</h1>
          <p className="text-slate-500 mt-1">Sistem Cerdas Peringatan Dini Harga Anjlok</p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center transition hover:shadow-md">
          <div className="bg-blue-50 text-blue-600 p-4 rounded-xl mr-4">
            <Package size={32} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Pasokan Tercatat</p>
            <h3 className="text-4xl font-extrabold text-slate-800">{totalPasokan} <span className="text-lg text-slate-500 font-medium">Kg</span></h3>
          </div>
        </div>

        <div className={`p-6 rounded-2xl shadow-sm border flex items-center transition hover:shadow-md ${statusBg} border-${statusColor.split('-')[1]}-200`}>
          <div className={`p-4 rounded-xl mr-4 ${statusColor} bg-white bg-opacity-60`}>
            <StatusIcon size={32} />
          </div>
          <div>
            <p className={`text-sm font-semibold uppercase tracking-wider ${statusColor} opacity-80`}>Status Pasar Saat Ini</p>
            <h3 className={`text-2xl font-bold ${statusColor}`}>{statusText}</h3>
          </div>
        </div>
      </div>

      {/* Map and Data Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[500px]">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h2 className="font-bold text-slate-700 flex items-center"><MapIcon className="mr-2" size={18}/> Peta Zonasi Panen Semarang</h2>
          </div>
          <div className="flex-grow relative z-0">
            <DynamicMap data={panenList} />
          </div>
        </div>

        {/* Data Panen List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[500px]">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
            <h2 className="font-bold text-slate-700 flex items-center"><Package className="mr-2" size={18}/> Data Panen Terbaru</h2>
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-3">
            {panenList.length === 0 ? (
              <p className="text-slate-500 text-center text-sm mt-10">Belum ada data panen yang dilaporkan.</p>
            ) : (
              panenList.map((item: any, idx: number) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex justify-between items-start transition hover:border-emerald-200 hover:shadow-sm">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{item.komoditas}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 font-medium">{new Date(item.tanggal).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap ml-2">
                    {item.berat} Kg
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

    </div>
  )
}
