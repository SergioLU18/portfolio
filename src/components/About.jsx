import { motion } from 'framer-motion'
import { FiCode, FiZap, FiTarget, FiLayers } from 'react-icons/fi'

/** Four highlight cards shown beside the bio */
const HIGHLIGHTS = [
  {
    icon: FiCode,
    title: 'Código limpio',
    desc:  'Escribo código mantenible, documentado y escalable desde el primer día.',
  },
  {
    icon: FiZap,
    title: 'Entrega rápida',
    desc:  'Iteraciones ágiles sin sacrificar calidad ni rendimiento.',
  },
  {
    icon: FiTarget,
    title: 'Orientado a resultados',
    desc:  'Cada línea de código resuelve un problema real de negocio.',
  },
  {
    icon: FiLayers,
    title: 'Full Stack',
    desc:  'Frontend, backend, mobile y cloud — una sola persona, todo el stack.',
  },
]

/**
 * "Sobre mí" section.
 * Two-column layout: bio text on the left, four highlight cards on the right.
 */
export default function About() {
  return (
    <section
      id="sobre-mi"
      className="section bg-neutral-50 dark:bg-[#0e0e0e]"
    >
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Bio ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="section-label mb-3">Sobre mí</p>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8 text-neutral-900 dark:text-white">
              Construyo productos digitales
              <br />
              <span className="text-gradient">que generan resultados</span>
            </h2>

            <div className="space-y-5 text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <p>
                Soy un desarrollador de software con experiencia en la construcción
                de aplicaciones web, móviles y sistemas de automatización. Me
                especializo en crear soluciones robustas y escalables que resuelven
                problemas reales — no solo tecnología por tecnología.
              </p>
              <p>
                Mi enfoque combina código de alta calidad con diseño centrado en
                el usuario. Trabajo con las herramientas más modernas del mercado
                —React, Node.js, Python, AWS— para entregar productos que no solo
                funcionan, sino que destacan frente a la competencia.
              </p>
              <p>
                Colaboro de forma cercana con cada cliente, desde la definición
                del problema hasta el lanzamiento y más allá. Creo en la
                comunicación clara, los plazos cumplidos y el código que se puede
                mantener con orgullo en el futuro.
              </p>
            </div>

            {/* Quick stats */}
            <div className="mt-10 flex gap-10">
              {[
                { value: '20+', label: 'Proyectos completados' },
                { value: '3+',  label: 'Años de experiencia'   },
                { value: '100%', label: 'Clientes satisfechos' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-bold text-gradient">{value}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Highlight cards ──────────────────────────── */}
          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="glass-card p-5 hover:border-cyan-400/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-400/5 group"
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 group-hover:bg-cyan-400/15 flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="text-cyan-400" size={20} />
                </div>

                <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1.5">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-500">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
