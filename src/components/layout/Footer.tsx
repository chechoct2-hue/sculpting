import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BRAND, SOCIAL } from '@/lib/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="relative z-10 flex flex-wrap justify-between items-center gap-6 px-6 md:px-14 py-10"
      style={{
        background: 'rgba(15,10,26,0.95)',
        borderTop: '1px solid rgba(168,85,247,0.1)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative w-7 h-7 flex-shrink-0">
          <Image
            src="/images/logo.svg"
            alt={BRAND.name}
            fill
            className="object-contain"
          />
        </div>
        <span className="font-grotesk font-bold text-white/70 text-sm tracking-wide">
          {BRAND.name}
        </span>
      </div>

      {/* Copyright */}
      <div className="font-dm text-xs text-white/25 tracking-wide">
        &copy; {currentYear} {BRAND.name} &bull; Hecho con ❤️ en {BRAND.country}
      </div>

      {/* Social links */}
      <div className="flex gap-5">
        {[
          { label: 'Instagram', href: SOCIAL.instagram },
          { label: 'TikTok', href: SOCIAL.tiktok },
          { label: 'WhatsApp', href: SOCIAL.whatsapp },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-dm text-sm text-white/30 hover:text-purple-glow transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
