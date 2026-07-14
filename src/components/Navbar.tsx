'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Leaf, Home, Edit3, Bot, LogOut } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'

export default function Navbar({ user }: { user: any }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    localStorage.removeItem('agribot_history')
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="bg-emerald-600 text-white p-2 rounded-lg mr-3 shadow-md flex items-center justify-center">
              <Leaf size={20} />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-800 tracking-tight">SIGAP-TANI</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">AI Supply Chain GIS</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`flex items-center font-semibold border-b-2 pb-5 pt-5 px-1 transition ${pathname === '/' ? 'text-emerald-600 border-emerald-600' : 'text-slate-500 border-transparent hover:text-emerald-600'}`}>
              <Home size={18} className="mr-1" /> Beranda
            </Link>
            <Link href="/lapor" className={`flex items-center font-semibold border-b-2 pb-5 pt-5 px-1 transition ${pathname === '/lapor' ? 'text-emerald-600 border-emerald-600' : 'text-slate-500 border-transparent hover:text-emerald-600'}`}>
              <Edit3 size={18} className="mr-1" /> Lapor Panen
            </Link>
            <Link href="/asisten" className={`flex items-center font-semibold border-b-2 pb-5 pt-5 px-1 transition ${pathname === '/asisten' ? 'text-emerald-600 border-emerald-600' : 'text-slate-500 border-transparent hover:text-emerald-600'}`}>
              <Bot size={18} className="mr-1" /> AgriBot AI
            </Link>
            
            {user ? (
              <button onClick={handleLogout} className="flex items-center bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium transition text-sm ml-4">
                <LogOut size={16} className="mr-1" /> Keluar
              </button>
            ) : (
              <Link href="/login" className="flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition text-sm ml-4 shadow-sm">
                Masuk
              </Link>
            )}
          </div>

          <div className="flex items-center md:hidden space-x-4">
            <Link href="/lapor" className="text-slate-500"><Edit3 size={20} /></Link>
            <Link href="/asisten" className="text-slate-500"><Bot size={20} /></Link>
            {user ? (
              <button onClick={handleLogout} className="text-red-500"><LogOut size={20} /></button>
            ) : (
              <Link href="/login" className="text-emerald-600 font-bold text-sm">Masuk</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
