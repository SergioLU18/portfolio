import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiSend, FiCheck, FiLinkedin, FiGithub, FiMessageCircle } from 'react-icons/fi'

/* ─── Contact info ─────────────────────────────────────── */

const CONTACT_ITEMS = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'hola@tudominio.com',     // ← CHANGE THIS
    href:  'mailto:hola@tudominio.com',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: '/in/tu-perfil',          // ← CHANGE THIS
    href:  'https://linkedin.com/in/tu-perfil',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: '/tu-usuario',            // ← CHANGE THIS
    href:  'https://github.com/tu-usuario',
  },
  {
    icon: FiMessageCircle,
    label: 'WhatsApp',
    value: '+52 (55) 1234-5678',     // ← CHANGE THIS
    href:  'https://wa.me/5551234567',
  },
]

/* ─── Form ──────────────────────────────────────────────── */

const INITIAL = { name: '', email: '', subject: '', message: '' }

const FORMSPREE_URL = 'https://formspree.io/f/xeelwpdw'

export default function Contact() {
  const [fields, setFields]   = useState(INITIAL)
  const [errors, setErrors]   = useState({})
  const [sent,   setSent]     = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  /* ── Validation ─────────────────────────────────────── */
  const validate = () => {
    const e = {}
    if (!fields.name.trim())                          e.name    = 'El nombre es requerido.'
    if (!fields.email.trim())                         e.email   = 'El correo es requerido.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
                                                       e.email   = 'Ingresa un correo válido.'
    if (!fields.message.trim())                       e.message = 'El mensaje es requerido.'
    return e
  }

  /* ── Submit handler ─────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }

    setErrors({})
    setSubmitError(false)
    setLoading(true)

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (res.ok) {
        setSent(true)
        setFields(INITIAL)
      } else {
        setSubmitError(true)
      }
    } catch {
      setSubmitError(true)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name])
      setErrors((prev) => { const n = { ...prev }; delete n[e.target.name]; return n })
  }

  /* ── Shared input class ─────────────────────────────── */
  const inputCls = (field) =>
    `w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-neutral-900 border text-sm outline-none transition-all duration-200 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 text-neutral-900 dark:text-neutral-100 ${
      errors[field]
        ? 'border-red-400 focus:border-red-400'
        : 'border-neutral-200 dark:border-neutral-800 focus:border-cyan-400 dark:focus:border-cyan-400'
    }`

  /* ─────────────────────────────────────────────────────── */
  return (
    <section id="contacto" className="section bg-neutral-50 dark:bg-[#0e0e0e]">
      <div className="container-max">

        {/* ── Header ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Contacto</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-4">
            Hablemos sobre{' '}
            <span className="text-gradient">tu proyecto</span>
          </h2>
          <p className="max-w-xl mx-auto text-neutral-500 dark:text-neutral-400">
            ¿Tienes una idea? ¿Necesitas un desarrollador confiable?
            Escríbeme y te respondo en menos de 24 horas.
          </p>
        </motion.div>

        {/* ── Two columns ──────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
              ¿Prefieres contactarme directamente?
            </h3>

            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-card hover:border-cyan-400/40 hover:-translate-y-0.5 group transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 group-hover:bg-cyan-400/20 flex items-center justify-center shrink-0 transition-colors duration-200">
                  <Icon className="text-cyan-400" size={18} />
                </div>
                <div>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500">{label}</p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-cyan-400 transition-colors duration-200">
                    {value}
                  </p>
                </div>
              </a>
            ))}

            {/* Availability note */}
            <div className="mt-6 p-4 rounded-xl border border-cyan-400/20 bg-cyan-400/5">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-sm font-semibold text-cyan-400">Disponible</span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 leading-relaxed">
                Actualmente acepto nuevos proyectos freelance. Mi tiempo de
                respuesta promedio es de menos de 24 horas.
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  /* ── Success state ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-cyan-400/10 flex items-center justify-center">
                      <FiCheck className="text-cyan-400" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                      ¡Mensaje enviado!
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xs">
                      Gracias por escribirme. Te responderé a la brevedad posible.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="mt-2 text-sm text-cyan-400 hover:underline"
                    >
                      Enviar otro mensaje
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form ── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                          Nombre <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={fields.name}
                          onChange={handleChange}
                          placeholder="Juan Pérez"
                          className={inputCls('name')}
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                          Correo <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={fields.email}
                          onChange={handleChange}
                          placeholder="juan@empresa.com"
                          className={inputCls('email')}
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Asunto
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={fields.subject}
                        onChange={handleChange}
                        placeholder="Quiero desarrollar una app de reservas"
                        className={inputCls('subject')}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Mensaje <span className="text-cyan-400">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={fields.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Cuéntame sobre tu proyecto, idea o consulta..."
                        className={`${inputCls('message')} resize-none`}
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 disabled:cursor-not-allowed text-black font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-cyan-400/25"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                          Enviando…
                        </>
                      ) : (
                        <>
                          <FiSend size={15} />
                          Enviar mensaje
                        </>
                      )}
                    </button>

                    {submitError && (
                      <p className="text-center text-xs text-red-400">
                        Hubo un error al enviar. Inténtalo de nuevo o escríbeme directamente.
                      </p>
                    )}

                    <p className="text-center text-xs text-neutral-400 dark:text-neutral-600">
                      Respondo en menos de 24 horas · Sin compromiso
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
