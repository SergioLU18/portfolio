import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'

const NAV_LINKS = [
  { label: 'Sobre mí',    href: '#sobre-mi'    },
  { label: 'Servicios',   href: '#servicios'   },
  { label: 'Proyectos',   href: '#proyectos'   },
  { label: 'Tecnologías', href: '#tecnologias' },
  { label: 'Contacto',    href: '#contacto'    },
]

const SOCIAL = [
  { icon: FiGithub,   href: 'https://github.com/tu-usuario',            label: 'GitHub'   },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/tu-perfil',         label: 'LinkedIn' },
  { icon: FiMail,     href: 'mailto:hola@tudominio.com',                 label: 'Email'    },
]

/**
 * Site footer.
 * Shows logo, navigation links, social icons and copyright.
 * Back-to-top button scrolls smoothly to #inicio.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-neutral-50 dark:bg-[#0e0e0e] border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* ── Top row ──────────────────────────────────── */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-10">

          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#inicio"
              className="font-mono font-bold text-xl text-gradient select-none"
            >
              {'<SJ />'}
            </a>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-500 max-w-xs">
              Desarrollador de Software &amp; Soluciones Digitales.
              Construyo ideas que escalan.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-cyan-400 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social + back to top */}
          <div className="flex items-center gap-3">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}

            <a
              href="#inicio"
              aria-label="Volver al inicio"
              className="w-9 h-9 rounded-lg flex items-center justify-center border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-200 ml-1"
            >
              <FiArrowUp size={16} />
            </a>
          </div>
        </div>

        {/* ── Divider ──────────────────────────────────── */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-400 dark:text-neutral-600">
            © {year} Tu Nombre. Todos los derechos reservados.
          </p>
          <p className="text-xs text-neutral-400 dark:text-neutral-600 font-mono">
            Construido con{' '}
            <span className="text-cyan-400">React</span> +{' '}
            <span className="text-cyan-400">Vite</span> +{' '}
            <span className="text-cyan-400">Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  )
}
