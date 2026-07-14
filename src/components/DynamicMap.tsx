'use client'

import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('@/components/Map'), { 
  ssr: false, 
  loading: () => <div className="h-full w-full bg-slate-100 animate-pulse flex items-center justify-center text-slate-400">Memuat Peta...</div> 
})

export default function DynamicMap({ data }: { data: any[] }) {
  return <MapComponent data={data} />
}
