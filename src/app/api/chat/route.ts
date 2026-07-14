import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    
    // Auth check
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { messages } = await req.json()
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 })
    }

    // Setup Supabase and get context
    const supabaseAdmin = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    
    // Fetch some basic context data for the bot
    const { data: panenList } = await supabaseAdmin
      .from('laporan_panen')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5)
    
    const totalPasokan = (panenList || []).reduce((sum, item) => sum + item.berat, 0)

    let pasokanContext = "Belum ada data pasokan."
    if (panenList && panenList.length > 0) {
      pasokanContext = `Total pasokan saat ini adalah ${totalPasokan} Kg.\nDetail terbaru:\n`
      panenList.forEach((p: any) => {
        pasokanContext += `- ${p.komoditas}: ${p.berat} Kg (Koordinat: ${p.koordinat})\n`
      })
    }

    const systemPrompt = {
      role: 'system',
      content: `Anda adalah AgriBot, asisten AI cerdas untuk platform SIGAP-TANI (Sistem Peringatan Dini Harga Anjlok).
Tugas Anda adalah memberikan saran tentang pertanian, harga pasar, komoditas, dan mencegah over-supply.
Gunakan bahasa Indonesia yang profesional namun ramah. Berikan insight yang actionable.

DATA REAL-TIME PANEN SAAT INI:
${pasokanContext}

Jika total pasokan komoditas tertentu tinggi, sarankan petani untuk menunda panen atau mencari pasar di luar daerah untuk mencegah harga anjlok.`
    }

    const apiMessages = [systemPrompt, ...messages]

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 1024,
      })
    })

    const data = await response.json()
    
    if (!response.ok) {
      console.error("Groq API Error:", data)
      throw new Error(data.error?.message || 'Failed to fetch from Groq')
    }

    return NextResponse.json({
      message: data.choices[0].message.content
    })

  } catch (error: any) {
    console.error("Chat API Error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
