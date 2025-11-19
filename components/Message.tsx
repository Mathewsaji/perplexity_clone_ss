"use client"
import React from 'react'

export default function Message({ text }: { text: string }) {
  return <div className="prose whitespace-pre-wrap">{text}</div>
}
