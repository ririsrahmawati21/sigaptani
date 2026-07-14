'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'

export async function submitPanen(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const komoditas = formData.get('komoditas') as string
  const berat = parseFloat(formData.get('berat') as string)
  const koordinat = formData.get('koordinat') as string

  // Use Admin client to bypass Row Level Security (RLS) if policies are not set
  const supabaseAdmin = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { error } = await supabaseAdmin
    .from('laporan_panen')
    .insert([
      {
        user_id: user.id,
        komoditas,
        berat,
        koordinat,
        tanggal: new Date().toISOString().split('T')[0], // yyyy-mm-dd
      }
    ])

  if (error) {
    redirect(`/lapor?message=Gagal+menyimpan+data:+${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/')
  redirect('/lapor?success=Data+berhasil+disimpan')
}
