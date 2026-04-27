'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useScrollY } from '@/hooks/useScrollY'
import { Button } from '@/components/ui/Button'
import { BRAND, SOCIAL } from '@/lib/constants'
import { cn } from '@/lib/cn'

export function Navbar() {
  const scrollY = useScrollY()
  const isScrolled = scrollY > 80
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const navLinks = [
    { label: 'Catálogo', href: '/catalogo' },
    { label: 'Colecciones', href: '/#colecciones' },
    { label: 'Proceso', href: '/#proceso' },
  ]

  return (
    <>
      <motion.nav
        layout
        animate={isScrolled ? 'scrolled' : 'top'}
        variants={{
          top: {
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            maxWidth: '100%',
            marginLeft: 0,
            marginTop: 0,
            borderRadius: 0,
            paddingTop: '1rem',
            paddingBottom: '1rem',
            paddingLeft: '3.5rem',
            paddingRight: '3.5rem',
            backgroundColor: 'rgba(15, 10, 26, 0.0)',
            borderBottomColor: 'rgba(168, 85, 247, 0.0)',
            boxShadow: '0 0px 0px rgba(107,33,168,0)',
          },
          scrolled: {
            top: 16,
            left: '50%',
            right: 'auto',
            width: '92%',
            maxWidth: '700px',
            marginLeft: '-46%',
            marginTop: 0,
            borderRadius: 9999,
            paddingTop: '0.6rem',
            paddingBottom: '0.6rem',
            paddingLeft: '1.5rem',
            paddingRight: '1.5rem',
            backgroundColor: 'rgba(26, 16, 48, 0.88)',
            borderBottomColor: 'rgba(168, 85, 247, 0.0)',
            boxShadow: '0 8px 40px rgba(107,33,168,0.25), 0 0 0 1px rgba(168,85,247,0.15)',
          },
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 32, mass: 0.8 }}
        className={cn(
          'fixed z-50 border border-purple/0 backdrop-blur-xl',
          isScrolled && 'border-purple/15'
        )}
        style={{ transformOrigin: 'top center' }}
      >
        <div className="flex items-center justify-between max-w-full">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-light rounded-xl flex-shrink-0"
            aria-label={BRAND.name}
          >
            {/* SVG Logo — transparent, renders perfectly on any background */}
            <div className={cn(
              'relative transition-all duration-300',
              isScrolled ? 'w-7 h-7' : 'w-9 h-9'
            )}>
              <Image
                src="/images/logo.svg"
                alt={BRAND.name}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Brand name — uses logo-normal.PNG as inline image in hero style */}
            <div className={cn(
              'relative overflow-hidden transition-all duration-300',
              isScrolled ? 'h-6 w-28' : 'h-8 w-36'
            )}>
              <Image
                src="/images/logo-normal.PNG"
                alt={BRAND.name}
                fill
                priority
                className="object-contain object-left mix-blend-screen brightness-125 contrast-110"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-dm text-sm font-medium text-cream/70 hover:text-purple-glow transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-purple-light group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
              <Button
                variant="gradient"
                className={cn(
                  'transition-all duration-300',
                  isScrolled ? 'py-1.5 px-4 text-xs' : 'py-2 px-5 text-sm'
                )}
              >
                Instagram
              </Button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-cream/80 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-deep/90 flex flex-col items-center justify-center pt-20"
          >
            {/* Decorative orb */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-purple/20 blur-[80px] pointer-events-none" />

            <div className="relative flex flex-col items-center gap-8 text-2xl font-syne font-bold">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-cream hover:text-purple-glow transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="mt-4"
              >
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Button variant="gradient" className="text-lg px-8 py-4">
                    Síguenos en Instagram
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
