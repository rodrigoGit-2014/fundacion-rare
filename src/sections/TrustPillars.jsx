import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ShieldCheck, Eye, Heart, Lock } from 'lucide-react'
import Section from '../components/layout/Section'

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Verificación Médica Independiente',
    description: 'Cada caso es revisado por médicos especialistas que no pertenecen a la fundación. Si existen dudas, la campaña no se publica. Sin excepciones.',
    color: 'bg-trust-50',
    iconBg: 'bg-trust-100',
    iconColor: 'text-trust-600',
    border: 'border-trust-100',
  },
  {
    icon: Eye,
    title: 'Transparencia de Fondos 100%',
    description: 'Publicamos un desglose mensual de cada peso recibido y gastado. Nada se oculta, nada se desvía. Todo es visible para cualquier persona.',
    color: 'bg-hope-50',
    iconBg: 'bg-hope-100',
    iconColor: 'text-hope-600',
    border: 'border-hope-100',
  },
  {
    icon: Heart,
    title: 'Acompañamiento Humano Real',
    description: 'Un coordinador de la fundación acompaña a cada familia durante todo el proceso. No son un número de ticket. Son una historia que importa.',
    color: 'bg-warm-50',
    iconBg: 'bg-warm-100',
    iconColor: 'text-warm-600',
    border: 'border-warm-100',
  },
  {
    icon: Lock,
    title: 'Tecnología Anticorrupción',
    description: 'Los fondos se transfieren directamente al proveedor médico o farmacéutico. Las familias nunca reciben el dinero en efectivo. Punto.',
    color: 'bg-stone-50',
    iconBg: 'bg-stone-100',
    iconColor: 'text-stone-600',
    border: 'border-stone-200',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function TrustPillars() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <Section id="confianza" background="cream">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent font-semibold text-trust-500 uppercase tracking-widest text-sm mb-3">
            Nuestros pilares
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Por qué somos diferentes
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Construimos confianza con hechos, no con promesas
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                variants={cardVariants}
                className={`${pillar.color} border ${pillar.border} rounded-card p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300`}
              >
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={inView ? { rotate: 0, scale: 1 } : {}}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                  className={`w-12 h-12 ${pillar.iconBg} rounded-xl flex items-center justify-center mb-5`}
                >
                  <Icon className={`w-6 h-6 ${pillar.iconColor}`} />
                </motion.div>
                <h3 className="font-body font-semibold text-stone-800 text-base mb-3 leading-snug">{pillar.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{pillar.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </Section>
  )
}
