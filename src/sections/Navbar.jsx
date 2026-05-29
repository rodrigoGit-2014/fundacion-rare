import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Button from '../components/ui/Button'

function LogoMark({ dark = false }) {
  const pillBg    = '#E8621A'
  const labelColor = dark ? '#5EEAD4' : '#ADA897'
  const textColor  = dark ? '#ffffff' : '#2C2820'

  return (
    <a href="#" className="flex items-center gap-3.5 group select-none">
      {/* Pill monogram */}
      <div
        className="flex-shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{
          background: pillBg,
          borderRadius: 9999,
          padding: '10px 20px',
        }}
      >
        <span
          className="font-display italic leading-none tracking-[-0.03em]"
          style={{ fontSize: 28, color: '#ffffff' }}
        >
          fr
        </span>
      </div>

      {/* Wordmark: dos líneas */}
      <div className="flex flex-col leading-none gap-1">
        <span
          className="font-accent font-medium tracking-[0.10em] uppercase"
          style={{ fontSize: 10, color: labelColor }}
        >
          fundación
        </span>
        <span
          className="font-display italic tracking-[-0.03em] leading-none"
          style={{ fontSize: 30, color: textColor }}
        >
          rare
        </span>
      </div>
    </a>
  )
}

const links = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Campañas', href: '#campanas' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Nosotros', href: '#impacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#FAFAF7]/92 backdrop-blur-md shadow-card' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <LogoMark dark={false} />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-600 hover:text-hope-600 font-body text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button variant="primary" size="sm" href="#cta">
              Donar ahora
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#FAFAF7] border-t border-stone-100 shadow-lg overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-stone-700 hover:text-hope-600 font-body font-medium py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button variant="primary" size="md" fullWidth href="#cta" onClick={() => setOpen(false)}>
                Donar ahora
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
