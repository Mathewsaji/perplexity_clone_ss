"use client"
import React from 'react'
import Chat from '../../components/Chat'
import { useSearchParams } from 'next/navigation'

export default function ChatPage() {
  const params = useSearchParams()
  const q = params?.get('q') ?? ''

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-6">
        <div className="max-w-3xl mx-auto border rounded-xl shadow-sm overflow-hidden">
          <Chat defaultQuestion={q} />
        </div>
      </div>
    </div>
  )
}
