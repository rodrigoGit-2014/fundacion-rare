import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FileText, Stethoscope, Eye } from 'lucide-react'
import Section from '../components/layout/Section'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Una familia abre su campaña',
    description: 'La familia crea su perfil con el apoyo de nuestro equipo. Documentamos el diagnóstico, el tratamiento necesario y el costo real. Sin letra chica, con total claridad.',
    color: 'bg-hope-100 text-hope-600',
    accent: 'text-hope-500',
  },
  {
    number: '02',
    icon: Stethoscope,
    title: 'Médicos verifican la información',
    description: 'Un panel de especialistas independientes valida el diagnóstico, el centro médico y el destino de los fondos. Solo las campañas verificadas se publican. Tiempo promedio: 72 horas.',
    color: 'bg-trust-100 text-trust-600',
    accent: 'text-trust-500',
  },
  {
    number: '03',
    icon: Eye,
    title: 'Tu donación llega y se registra',
    description: 'Cada peso donado queda registrado en un reporte público. La familia actualiza el estado de salud del paciente. Tú ves exactamente adónde fue tu dinero, en todo momento.',
    color: 'bg-warm-100 text-warm-600',
    accent: 'text-warm-600',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function HowItWorks() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <Section id="como-funciona" background="white">
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-accent font-semibold text-hope-500 uppercase tracking-widest text-sm mb-3">
            El proceso
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Así funciona
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Tres pasos para que tu ayuda llegue exactamente donde más importa
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative grid md:grid-cols-3 gap-8 lg:gap-12"
        >
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-px bg-gradient-to-r from-hope-200 via-trust-200 to-warm-200 z-0" />

          {steps.map((step) => {
            const Icon = step.icon
            return (
              <motion.div key={step.number} variants={itemVariants} className="relative z-10 flex flex-col items-center text-center">
                {/* Number + Icon */}
                <div className="relative mb-6">
                  <div className={`w-20 h-20 rounded-card ${step.color} flex items-center justify-center shadow-card mx-auto`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <span className={`absolute -top-2 -right-2 font-accent font-bold text-xs ${step.accent} bg-white rounded-pill px-2 py-0.5 shadow-card border border-stone-100`}>
                    {step.number}
                  </span>
                </div>

                <h3 className="font-body font-semibold text-stone-800 text-lg mb-3">{step.title}</h3>
                <p className="text-stone-500 text-base leading-relaxed">{step.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </Section>
  )
}
