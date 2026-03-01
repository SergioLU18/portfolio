import { motion } from 'framer-motion'
import {
  FiMonitor,
  FiSmartphone,
  FiZap,
  FiLink,
  FiCreditCard,
  FiBarChart2,
  FiCloud,
  FiMessageCircle,
} from 'react-icons/fi'

const SERVICES = [
  {
    icon: FiMonitor,
    title: 'Aplicaciones Web Modernas',
    desc:
      'Plataformas web rápidas, accesibles y atractivas construidas con las tecnologías más demandadas del mercado.',
  },
  {
    icon: FiSmartphone,
    title: 'Apps Móviles',
    desc:
      'Aplicaciones nativas y multiplataforma para iOS y Android con experiencias fluidas y optimizadas.',
  },
  {
    icon: FiZap,
    title: 'Automatizaciones y Bots',
    desc:
      'Elimino tareas repetitivas con flujos automatizados para que tu equipo se enfoque en lo que importa.',
  },
  {
    icon: FiLink,
    title: 'Integraciones con APIs',
    desc:
      'Conecto tu negocio con cualquier servicio externo: CRMs, ERPs, redes sociales, marketplaces y más.',
  },
  {
    icon: FiCreditCard,
    title: 'Sistemas de Pagos',
    desc:
      'Implementaciones seguras con Stripe, PayPal, MercadoPago y otras pasarelas según tu mercado.',
  },
  {
    icon: FiBarChart2,
    title: 'Dashboards y Paneles',
    desc:
      'Visualiza tus métricas clave en tiempo real con paneles analíticos claros y accionables.',
  },
  {
    icon: FiCloud,
    title: 'Plataformas SaaS',
    desc:
      'Construyo productos SaaS listos para escalar y monetizar desde el primer lanzamiento.',
  },
  {
    icon: FiMessageCircle,
    title: 'Chatbots Inteligentes',
    desc:
      'Automatizo la atención al cliente con bots para WhatsApp, Telegram, web y más — potenciados con IA.',
  },
]

/**
 * "Servicios" section.
 * Renders a 2 × 4 grid (responsive) of service cards with icon, title and description.
 */
export default function Services() {
  return (
    <section id="servicios" className="section bg-white dark:bg-[#0a0a0a]">
      <div className="container-max">

        {/* ── Section header ───────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Servicios</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">
            ¿Qué puedo construir{' '}
            <span className="text-gradient">para ti?</span>
          </h2>
          <p className="max-w-xl mx-auto text-neutral-500 dark:text-neutral-400">
            Desde un MVP hasta una plataforma escalable — ofrezco soluciones
            end-to-end adaptadas a cada etapa de tu negocio.
          </p>
        </motion.div>

        {/* ── Cards grid ───────────────────────────────── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: 'easeOut' }}
              className="glass-card p-6 flex flex-col gap-4 group hover:border-cyan-400/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/5 cursor-default"
            >
              {/* Icon container */}
              <div className="w-11 h-11 rounded-xl bg-cyan-400/10 group-hover:bg-cyan-400/20 flex items-center justify-center transition-colors duration-300 shrink-0">
                <Icon className="text-cyan-400" size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-500">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
