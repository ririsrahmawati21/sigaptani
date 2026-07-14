import Link from 'next/link'
import { login } from '../auth/actions'
import { Leaf } from 'lucide-react'

export default async function LoginPage({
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
          <h2 className="text-3xl font-bold text-white tracking-tight">Selamat Datang</h2>
          <p className="text-emerald-100 mt-2 text-sm">Masuk untuk mengelola hasil panen Anda</p>
        </div>
        
        <div className="p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input 
                name="email" 
                type="email" 
                required 
                autoComplete="off"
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
                autoComplete="off"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none" 
                placeholder="••••••••" 
              />
            </div>
            
            <button 
              formAction={login}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5"
            >
              Masuk Sekarang
            </button>
            
            {resolvedParams?.message && (
              <p className="mt-4 p-4 bg-red-50 text-red-600 text-center text-sm font-medium rounded-xl border border-red-100">
                {resolvedParams.message}
              </p>
            )}
          </form>
          
          <p className="mt-8 text-center text-sm text-slate-500 font-medium">
            Belum punya akun?{' '}
            <Link href="/register" className="text-emerald-600 hover:text-emerald-700 font-bold hover:underline transition-all">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
