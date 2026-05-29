import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CreditCard, CheckCircle2, Building2, Receipt, HeartPulse } from 'lucide-react'
import Section from '../components/layout/Section'

const steps = [
  {
    icon: CreditCard,
    title: 'Tu donación ingresa',
    description: 'Registrada al instante con número de transacción único y encriptación SSL.',
    color: 'bg-hope-100 text-hope-600',
    dot: 'bg-hope-500',
  },
  {
    icon: CheckCircle2,
    title: 'Verificación interna',
    description: 'Nuestro equipo confirma el monto y lo asigna a la campaña correspondiente.',
    color: 'bg-trust-100 text-trust-600',
    dot: 'bg-trust-500',
  },
  {
    icon: Building2,
    title: 'Pago directo al proveedor',
    description: 'Transferencia directa al hospital, farmacia o especialista. Sin pasar por la familia.',
    color: 'bg-warm-100 text-warm-600',
    dot: 'bg-warm-500',
  },
  {
    icon: Receipt,
    title: 'Comprobante público',
    description: 'El recibo queda visible en el perfil de la campaña para cualquier persona.',
    color: 'bg-stone-100 text-stone-600',
    dot: 'bg-stone-500',
  },
  {
    icon: HeartPulse,
    title: 'Actualización de salud',
    description: 'La familia informa el estado del paciente dentro de los siguientes 30 días.',
    color: 'bg-trust-100 text-trust-600',
    dot: 'bg-trust-700',
  },
]

export default function DonationTraceability() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <Section id="trazabilidad" background="cream">
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-accent font-semibold text-hope-500 uppercase tracking-widest text-sm mb-3">
            Trazabilidad completa
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Tu donación, visible en todo momento
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Sabemos que la transparencia no es un valor agregado — es lo mínimo que mereces
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-stone-200 -translate-x-1/2" />

          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            style={{ transformOrigin: 'top' }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-hope-300 via-trust-300 to-trust-500 -translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-12">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isLeft ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <div className={`bg-white rounded-card shadow-card p-5 border border-stone-100 inline-block w-full`}>
                      <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 ${step.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-body font-semibold text-stone-800 text-base">{step.title}</h3>
                      </div>
                      <p className="text-stone-500 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Dot (desktop) */}
                  <div className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 ${step.dot} rounded-full border-2 border-white shadow-card z-10`} />

                  {/* Dot (mobile) */}
                  <div className={`md:hidden w-3 h-3 ${step.dot} rounded-full mt-1 flex-shrink-0`} />

                  {/* Empty space opposite */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}
