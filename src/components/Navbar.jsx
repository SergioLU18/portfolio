import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'

const NAV_LINKS = [
  { label: 'Sobre mí',    href: '#sobre-mi'    },
  { label: 'Servicios',   href: '#servicios'   },
  { label: 'Proyectos',   href: '#proyectos'   },
  { label: 'Tecnologías', href: '#tecnologias' },
  { label: 'Contacto',    href: '#contacto'    },
]

/**
 * Sticky navigation bar.
 * - Transparent at the top of the page, blurred / bordered when scrolled.
 * - Includes a dark-mode toggle and a responsive mobile drawer.
 */
export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  // Track scroll position to switch background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu when viewport grows past md breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = (e) => { if (e.matches) setMenuOpen(false) }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        {/* ── Logo ───────────────────────────────────────── */}
        <a
          href="#inicio"
          className="font-mono font-bold text-lg text-gradient select-none"
          aria-label="Ir al inicio"
        >
          {'<SJ />'}
        </a>

        {/* ── Desktop links ──────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-cyan-400 dark:hover:text-cyan-400 transition-colors duration-200 relative group"
              >
                {label}
                {/* animated underline */}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* ── Right controls ─────────────────────────────── */}
        <div className="flex items-center gap-2">
          {/* Dark / Light toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-cyan-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-200"
          >
            {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-cyan-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-200"
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ──────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800"
          >
            <ul className="flex flex-col px-6 py-4 gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-cyan-400 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
