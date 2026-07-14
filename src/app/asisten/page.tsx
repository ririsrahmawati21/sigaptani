'use client'

import { useState, useEffect, useRef } from 'react'
import { Bot, Send, User, Loader2 } from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export default function AsistenPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load history from localStorage
    const saved = localStorage.getItem('agribot_history')
    if (saved) {
      try {
        setMessages(JSON.parse(saved))
      } catch (e) {
        setMessages([{ role: 'assistant', content: 'Halo! Saya AgriBot. Ada yang bisa saya bantu terkait pertanian dan panen hari ini?' }])
      }
    } else {
      setMessages([{ role: 'assistant', content: 'Halo! Saya AgriBot. Ada yang bisa saya bantu terkait pertanian dan panen hari ini?' }])
    }
  }, [])

  useEffect(() => {
    // Save history to localStorage
    if (messages.length > 0) {
      localStorage.setItem('agribot_history', JSON.stringify(messages))
    }
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    
    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }]
    setMessages(newMessages)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Terjadi kesalahan')
      }

      setMessages([...newMessages, { role: 'assistant', content: data.message }])
    } catch (error: any) {
      setMessages([...newMessages, { role: 'assistant', content: `Maaf, sistem sedang sibuk: ${error.message}` }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)] flex flex-col">
      <div className="bg-white rounded-t-2xl shadow-sm border border-slate-200 p-6 flex items-center bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
        <div className="bg-white/20 p-3 rounded-xl mr-4 shadow-inner">
          <Bot size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">AgriBot AI</h2>
          <p className="text-emerald-100 text-sm">Konsultan Pertanian Cerdas Anda</p>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 border-x border-slate-200 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm mt-1 ${
                msg.role === 'user' ? 'bg-emerald-600 text-white ml-3' : 'bg-white text-emerald-600 border border-emerald-100 mr-3'
              }`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`px-5 py-3 rounded-2xl shadow-sm text-[15px] leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none whitespace-pre-wrap'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] flex-row">
              <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm mt-1 bg-white text-emerald-600 border border-emerald-100 mr-3">
                <Bot size={20} />
              </div>
              <div className="px-5 py-3 rounded-2xl shadow-sm bg-white text-slate-500 border border-slate-100 rounded-tl-none flex items-center space-x-2">
                <Loader2 className="animate-spin" size={16} />
                <span>AgriBot sedang berpikir...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white rounded-b-2xl shadow-sm border border-slate-200 p-4">
        <form onSubmit={sendMessage} className="flex space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Tanyakan sesuatu tentang panen atau harga pasar..."
            className="flex-1 px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Send size={24} />
          </button>
        </form>
      </div>
    </div>
  )
}
