'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Phone } from 'lucide-react'
import { shop } from '@/lib/shop-data'

export function CallMenu() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    function handlePointer(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
      >
        <Phone className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">कॉल करा</span>
        <span className="sr-only sm:hidden">कॉल करा</span>
        <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div
          id={menuId}
          className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg"
        >
          <p className="border-b border-border px-4 py-3 text-sm font-semibold text-muted-foreground">संपर्क क्रमांक</p>
          <ul className="flex flex-col">
            {shop.phones.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 font-semibold transition-colors hover:bg-muted"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums">{p.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
