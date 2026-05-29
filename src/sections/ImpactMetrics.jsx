import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Heart, TrendingUp, ShieldCheck, Clock } from 'lucide-react'
import Section from '../components/layout/Section'
import CounterNumber from '../components/ui/CounterNumber'

const metrics = [
  {
    icon: Heart,
    value: 340,
    suffix: '+',
    label: 'Familias apoyadas',
    sublabel: 'en Chile y Latinoamérica',
    color: 'text-hope-500',
    bg: 'bg-hope-50',
    iconBg: 'bg-hope-100',
  },
  {
    icon: TrendingUp,
    value: 1200,
    prefix: '$',
    suffix: 'M',
    label: 'CLP recaudados',
    sublabel: 'transferidos directamente',
    color: 'text-trust-500',
    bg: 'bg-trust-50',
    iconBg: 'bg-trust-100',
  },
  {
    icon: ShieldCheck,
    value: 98,
    suffix: '%',
    label: 'Fondos a destino',
    sublabel: 'de transparencia reportada',
    color: 'text-warm-600',
    bg: 'bg-warm-50',
    iconBg: 'bg-warm-100',
  },
  {
    icon: Clock,
    value: 72,
    suffix: 'h',
    label: 'Verificación promedio',
    sublabel: 'de diagnóstico a campaña',
    color: 'text-stone-600',
    bg: 'bg-stone-100',
    iconBg: 'bg-stone-200',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function ImpactMetrics() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <Section id="impacto" background="white">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent font-semibold text-hope-500 uppercase tracking-widest text-sm mb-3">
            Desde 2021
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            El impacto en números
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Construyendo confianza con resultados reales y verificables
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {metrics.map((m) => {
            const Icon = m.icon
            return (
              <motion.div
                key={m.label}
                variants={itemVariants}
                className={`${m.bg} rounded-card p-6 text-center border border-stone-100`}
              >
                <div className={`w-12 h-12 ${m.iconBg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-6 h-6 ${m.color}`} />
                </div>
                <p className={`font-display font-bold ${m.color} mb-1`} style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}>
                  <CounterNumber
                    end={m.value}
                    prefix={m.prefix || ''}
                    suffix={m.suffix || ''}
                    duration={2.5}
                  />
                </p>
                <p className="font-accent font-semibold text-stone-800 text-sm mb-1">{m.label}</p>
                <p className="text-stone-400 text-xs">{m.sublabel}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </Section>
  )
}
