'use client'

import { useEffect, useState } from 'react'
export function useWhatsAppNumber() {
  const [number, setNumber] = useState<string | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    async function refresh() {
      try {
        const response = await fetch('/settings/whatsapp.json', { cache: 'no-store', signal: controller.signal })
        if (!response.ok) return
        const data = await response.json()
        if (/^[1-9]\d{9,14}$/.test(data.number)) setNumber(data.number)
      } catch {
        // The bundled setting also works when the network is unavailable.
      }
    }
    void refresh()
    window.addEventListener('focus', refresh)
    return () => {
      controller.abort()
      window.removeEventListener('focus', refresh)
    }
  }, [])
  return number
}
