import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUpRight, FiClock, FiZap } from 'react-icons/fi'

/* ─── Data ──────────────────────────────────────────────── */

const CATEGORIES = ['Todos', 'Web', 'Mobile', 'Automatización', 'IA']

const PROJECTS = [
  {
    id: 1,
    name:     'Plataforma de Reservas',
    desc:     'Sistema de citas en línea para clínicas, salones y profesionales independientes. Calendario inteligente, recordatorios automáticos y pagos integrados.',
    stack:    ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    category: 'Web',
    status:   'dev',   // 'dev' | 'soon'
    color:    'from-cyan-500/10 to-blue-500/10',
  },
  {
    id: 2,
    name:     'App Financiera Personal',
    desc:     'Dashboard de finanzas personales con análisis de gastos, metas de ahorro y proyecciones inteligentes basadas en tus hábitos.',
    stack:    ['React Native', 'Python', 'MongoDB', 'Plaid API'],
    category: 'Mobile',
    status:   'soon',
    color:    'from-emerald-500/10 to-teal-500/10',
  },
  {
    id: 3,
    name:     'Chatbot Empresarial',
    desc:     'Bot de atención al cliente multicanal (WhatsApp + web) con IA conversacional. Resolución automática del 70% de consultas frecuentes.',
    stack:    ['Python', 'OpenAI', 'WhatsApp Business API', 'FastAPI'],
    category: 'IA',
    status:   'dev',
    color:    'from-violet-500/10 to-purple-500/10',
  },
  {
    id: 4,
    name:     'Sistema de Pedidos',
    desc:     'Gestión de pedidos para restaurantes con app para clientes, panel de cocina en tiempo real y módulo de repartidores.',
    stack:    ['React', 'Expo', 'Node.js', 'Socket.io'],
    category: 'Mobile',
    status:   'soon',
    color:    'from-orange-500/10 to-amber-500/10',
  },
  {
    id: 5,
    name:     'Dashboard Analítico',
    desc:     'Panel de métricas para e-commerce con reportes de ventas, comportamiento de usuarios y predicciones de demanda.',
    stack:    ['Next.js', 'PostgreSQL', 'Recharts', 'AWS'],
    category: 'Web',
    status:   'dev',
    color:    'from-sky-500/10 to-indigo-500/10',
  },
  {
    id: 6,
    name:     'Automatización de Reportes',
    desc:     'Pipeline de automatización que extrae datos de múltiples fuentes, genera reportes PDF y los envía por email de forma programada.',
    stack:    ['Python', 'n8n', 'Google Sheets API', 'Docker'],
    category: 'Automatización',
    status:   'soon',
    color:    'from-rose-500/10 to-pink-500/10',
  },
]

/* ─── Sub-components ────────────────────────────────────── */

function StatusBadge({ status }) {
  if (status === 'dev') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
        <FiZap size={10} />
        En desarrollo
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700">
      <FiClock size={10} />
      Próximamente
    </span>
  )
}

function CategoryBadge({ category }) {
  return (
    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
      {category}
    </span>
  )
}

function ProjectCard({ project }) {
  const { name, desc, stack, category, status, color } = project

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="glass-card overflow-hidden flex flex-col group hover:border-cyan-400/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 transition-all duration-300"
    >
      {/* Gradient accent strip */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${color.replace('/10', '/60')}`} />

      {/* Card body */}
      <div className="p-6 flex flex-col gap-4 flex-1">

        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <StatusBadge status={status} />
            <CategoryBadge category={category} />
          </div>
          <FiArrowUpRight
            size={18}
            className="text-neutral-300 dark:text-neutral-600 group-hover:text-cyan-400 shrink-0 transition-colors duration-200"
          />
        </div>

        {/* Project name */}
        <h3 className="text-base font-semibold text-neutral-900 dark:text-white leading-snug">
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-500 flex-1">
          {desc}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800">
          {stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono text-neutral-500 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

/* ─── Main component ────────────────────────────────────── */

/**
 * "Proyectos" section.
 * Shows a filterable grid of project cards. All are placeholder / in-progress.
 */
export default function Projects() {
  const [active, setActive] = useState('Todos')

  const filtered =
    active === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active)

  return (
    <section id="proyectos" className="section bg-neutral-50 dark:bg-[#0e0e0e]">
      <div className="container-max">

        {/* ── Header ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Proyectos</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">
            Lo que estoy{' '}
            <span className="text-gradient">construyendo</span>
          </h2>
          <p className="max-w-xl mx-auto text-neutral-500 dark:text-neutral-400">
            Una muestra de los tipos de proyectos en los que trabajo.
            Portafolio actualizado constantemente.
          </p>
        </motion.div>

        {/* ── Category filters ─────────────────────────── */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                active === cat
                  ? 'bg-cyan-400 border-cyan-400 text-black shadow-md shadow-cyan-400/20'
                  : 'border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:border-cyan-400/50 hover:text-cyan-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Cards grid ───────────────────────────────── */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── CTA ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-4">
            ¿Tienes un proyecto en mente?
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-cyan-400 text-cyan-400 font-semibold text-sm hover:bg-cyan-400 hover:text-black transition-all duration-200 hover:-translate-y-0.5"
          >
            Conversemos sobre tu idea
            <FiArrowUpRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  )
}
