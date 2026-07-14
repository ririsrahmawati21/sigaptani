import Link from 'next/link'
import { signup } from '../auth/actions'
import { Leaf } from 'lucide-react'

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const resolvedParams = await searchParams
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-emerald-600 p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4 shadow-inner">
            <Leaf className="text-emerald-600" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Daftar Akun Baru</h2>
          <p className="text-emerald-100 mt-2 text-sm">Bergabung dengan ekosistem SIGAP-TANI</p>
        </div>
        
        <div className="p-8">
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Pengguna (Username)</label>
              <input 
                name="username" 
                type="text" 
                required 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none" 
                placeholder="Nama Anda" 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input 
                name="email" 
                type="email" 
                required 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none" 
                placeholder="Alamat Email Anda" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Kata Sandi</label>
              <input 
                name="password" 
                type="password" 
                required 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none" 
                placeholder="••••••••" 
              />
            </div>
            
            <button 
              formAction={signup}
              className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5"
            >
              Buat Akun
            </button>
            
            {resolvedParams?.message && (
              <p className="mt-4 p-4 bg-red-50 text-red-600 text-center text-sm font-medium rounded-xl border border-red-100">
                {resolvedParams.message}
              </p>
            )}
          </form>
          
          <p className="mt-8 text-center text-sm text-slate-500 font-medium">
            Sudah punya akun?{' '}
            <Link href="/login" className="text-emerald-600 hover:text-emerald-700 font-bold hover:underline transition-all">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
