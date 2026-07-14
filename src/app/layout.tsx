import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { createClient } from '@/utils/supabase/server'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SIGAP-TANI - AI Supply Chain GIS',
  description: 'Platform cerdas untuk memantau, memetakan, dan mengalokasikan hasil panen guna mencegah harga anjlok.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <html lang="id">
      <body className={`${inter.className} bg-slate-50 text-slate-800 antialiased flex flex-col min-h-screen`}>
        <Navbar user={user} />
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  )
}
