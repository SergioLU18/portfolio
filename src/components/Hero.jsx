import { motion } from 'framer-motion'
import { FiArrowDown, FiArrowRight } from 'react-icons/fi'

/** Simple stagger helper */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut', delay },
})

/**
 * Hero section — full-screen landing with name, title, description and CTAs.
 * Background uses two blurred gradient orbs for a modern, ambient look.
 */
export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6"
    >
      {/* ── Background orbs ─────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {/* Top-left orb */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-cyan-400/10 blur-[120px]" />
        {/* Bottom-right orb */}
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      {/* ── Dot grid overlay ────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* ── Content ─────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* Status badge */}
        <motion.div {...fadeUp(0.1)} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Disponible para proyectos freelance
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          {...fadeUp(0.2)}
          className="font-mono text-neutral-400 dark:text-neutral-500 text-base mb-2"
        >
          Hola, soy
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.3)}
          className="text-5xl sm:text-6xl lg:text-[5.5rem] font-extrabold tracking-tight leading-none mb-5"
        >
          {/* ── CHANGE THIS to your name ── */}
          <span className="text-gradient">Sergio López</span>
        </motion.h1>

        {/* Title */}
        <motion.h2
          {...fadeUp(0.4)}
          className="text-xl sm:text-2xl font-semibold text-neutral-600 dark:text-neutral-300 mb-6"
        >
          Desarrollador de Software &amp; Soluciones Digitales
        </motion.h2>

        {/* Description */}
        <motion.p
          {...fadeUp(0.5)}
          className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed mb-10"
        >
          Convierto ideas en productos digitales modernos. Desde aplicaciones web
          y móviles hasta automatizaciones inteligentes — construyo soluciones que
          escalan con tu negocio y generan resultados reales.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.6)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyan-400/30 hover:-translate-y-0.5"
          >
            Ver proyectos
            <FiArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:border-cyan-400 dark:hover:border-cyan-400 text-neutral-700 dark:text-neutral-300 font-semibold transition-all duration-200 hover:-translate-y-0.5"
          >
            Contactarme
          </a>
        </motion.div>

        {/* Tech hint pills */}
        <motion.div
          {...fadeUp(0.75)}
          className="mt-14 flex flex-wrap justify-center gap-2"
        >
          {['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'OpenAI'].map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-mono text-neutral-400 dark:text-neutral-500 border border-neutral-200 dark:border-neutral-800"
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ────────────────────────────── */}
      <motion.a
        href="#sobre-mi"
        aria-label="Ir a Sobre mí"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-neutral-400 hover:text-cyan-400 transition-colors duration-200"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  )
}
