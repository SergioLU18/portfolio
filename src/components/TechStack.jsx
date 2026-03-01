import { motion } from 'framer-motion'
import {
  FiCode,
  FiServer,
  FiSmartphone,
  FiCloud,
  FiCpu,
} from 'react-icons/fi'

/* ─── Data ──────────────────────────────────────────────── */

const CATEGORIES = [
  {
    id:    'frontend',
    icon:  FiCode,
    label: 'Frontend',
    color: 'text-cyan-400',
    bg:    'bg-cyan-400/10',
    items: [
      { name: 'React',       level: 95 },
      { name: 'Next.js',     level: 88 },
      { name: 'TypeScript',  level: 85 },
      { name: 'Tailwind CSS',level: 92 },
      { name: 'Vue.js',      level: 70 },
      { name: 'Framer Motion', level: 80 },
    ],
  },
  {
    id:    'backend',
    icon:  FiServer,
    label: 'Backend',
    color: 'text-violet-400',
    bg:    'bg-violet-400/10',
    items: [
      { name: 'Node.js',    level: 90 },
      { name: 'Python',     level: 88 },
      { name: 'FastAPI',    level: 82 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB',    level: 80 },
      { name: 'Redis',      level: 72 },
    ],
  },
  {
    id:    'mobile',
    icon:  FiSmartphone,
    label: 'Mobile',
    color: 'text-emerald-400',
    bg:    'bg-emerald-400/10',
    items: [
      { name: 'React Native', level: 85 },
      { name: 'Expo',         level: 88 },
      { name: 'Flutter',      level: 65 },
    ],
  },
  {
    id:    'cloud',
    icon:  FiCloud,
    label: 'Cloud / Infra',
    color: 'text-orange-400',
    bg:    'bg-orange-400/10',
    items: [
      { name: 'AWS',            level: 78 },
      { name: 'Vercel',         level: 92 },
      { name: 'Docker',         level: 82 },
      { name: 'GitHub Actions', level: 80 },
      { name: 'Firebase',       level: 75 },
    ],
  },
  {
    id:    'ai',
    icon:  FiCpu,
    label: 'IA / Automatización',
    color: 'text-rose-400',
    bg:    'bg-rose-400/10',
    items: [
      { name: 'OpenAI API',  level: 88 },
      { name: 'LangChain',   level: 75 },
      { name: 'n8n',         level: 82 },
      { name: 'Zapier',      level: 78 },
      { name: 'Puppeteer',   level: 70 },
    ],
  },
]

/* ─── Sub-components ────────────────────────────────────── */

/** Single category card with a pill list of technologies */
function CategoryCard({ category, index }) {
  const { icon: Icon, label, color, bg, items } = category

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="glass-card p-6 hover:border-cyan-400/30 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
          <Icon className={color} size={18} />
        </div>
        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm">{label}</h3>
      </div>

      {/* Tech pills */}
      <div className="flex flex-wrap gap-2">
        {items.map(({ name }) => (
          <span
            key={name}
            className="px-3 py-1 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-900 hover:border-cyan-400/50 hover:text-cyan-400 transition-colors duration-200 cursor-default"
          >
            {name}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

/* ─── Main component ────────────────────────────────────── */

/**
 * "Tecnologías" section.
 * Displays tech stack organized into five categories with pill badges.
 */
export default function TechStack() {
  return (
    <section id="tecnologias" className="section bg-white dark:bg-[#0a0a0a]">
      <div className="container-max">

        {/* ── Header ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Tecnologías</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">
            Mi stack{' '}
            <span className="text-gradient">técnico</span>
          </h2>
          <p className="max-w-xl mx-auto text-neutral-500 dark:text-neutral-400">
            Herramientas con las que trabajo a diario para construir productos
            modernos, escalables y de alto rendimiento.
          </p>
        </motion.div>

        {/* ── Grid — first row: 3 cols, second row: 2 cols centered ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {CATEGORIES.slice(0, 3).map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5 lg:max-w-2xl lg:mx-auto">
          {CATEGORIES.slice(3).map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i + 3} />
          ))}
        </div>

        {/* ── Bottom quote ─────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 text-center text-sm text-neutral-400 dark:text-neutral-600 font-mono"
        >
          "La mejor tecnología es la que resuelve el problema correctamente."
        </motion.p>

      </div>
    </section>
  )
}
