import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Quote } from 'lucide-react'
import Section from '../components/layout/Section'
import Avatar from '../components/ui/Avatar'

const testimonials = [
  {
    quote: 'Cuando el médico nos dio el diagnóstico, sentí que el suelo desaparecía bajo mis pies. Esta fundación no solo nos ayudó a recaudar los fondos — nos dio acompañamiento real cuando más lo necesitábamos. Nunca estuvimos solos.',
    name: 'Carmen Rodríguez',
    role: 'Madre de Sofía, 4 años',
    location: 'Santiago, Chile',
    initials: 'CR',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&q=80&auto=format',
    type: 'Familia',
  },
  {
    quote: 'Soy donante recurrente hace dos años. Lo que me hizo quedarme no fue la emoción — fue ver el comprobante de transferencia directamente al hospital. Nadie tocó ese dinero antes de llegar donde debía. Eso no lo encuentras en otro lado.',
    name: 'Javier Morales',
    role: 'Donante desde 2022',
    location: 'Concepción, Chile',
    initials: 'JM',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format',
    type: 'Donante',
    featured: true,
  },
  {
    quote: 'Mi hermano tiene 32 años y una enfermedad que casi nadie conoce. Pensé que nadie iba a donar. Me equivoqué. Hoy hay más de mil personas que conocen el nombre de su diagnóstico y que donaron por él. Eso es lo que hace esta fundación.',
    name: 'Andrea Fuentes',
    role: 'Hermana de paciente',
    location: 'Valparaíso, Chile',
    initials: 'AF',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format',
    type: 'Familia',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <Section id="testimonios" background="gradient">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent font-semibold text-hope-500 uppercase tracking-widest text-sm mb-3">
            Historias reales
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Voces que importan
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Las personas detrás de cada campaña y cada donación
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-3 gap-6 items-start"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className={`bg-white rounded-card shadow-card border border-stone-100 p-6 flex flex-col gap-5 ${
                t.featured ? 'lg:scale-105 lg:shadow-card-hover border-hope-100' : ''
              }`}
            >
              {/* Quote icon */}
              <div className="flex items-start justify-between">
                <Quote className="w-8 h-8 text-hope-200 fill-hope-100 flex-shrink-0" />
                <span className="px-2.5 py-1 bg-stone-100 text-stone-500 rounded-pill text-xs font-accent font-medium">
                  {t.type}
                </span>
              </div>

              {/* Quote text */}
              <motion.p
                initial={{ filter: 'blur(4px)', opacity: 0 }}
                animate={inView ? { filter: 'blur(0px)', opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-display italic text-stone-700 text-base leading-relaxed flex-1"
                style={{ fontStyle: 'italic' }}
              >
                "{t.quote}"
              </motion.p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                <Avatar
                  src={t.image}
                  alt={t.name}
                  initials={t.initials}
                  size="md"
                  ring
                  ringColor="hope"
                />
                <div>
                  <p className="font-accent font-semibold text-stone-800 text-sm">{t.name}</p>
                  <p className="text-stone-500 text-xs">{t.role}</p>
                  <p className="text-stone-400 text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
