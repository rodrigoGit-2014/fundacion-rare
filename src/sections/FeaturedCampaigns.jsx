import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Clock, MapPin, ShieldCheck } from 'lucide-react'
import Section from '../components/layout/Section'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'

const campaigns = [
  {
    name: 'Sofía',
    age: 4,
    diagnosis: 'Atrofia muscular espinal tipo II',
    location: 'Santiago, Chile',
    goalAmount: '2.800.000',
    raisedAmount: '1.960.000',
    percentage: 70,
    donors: 847,
    daysLeft: 18,
    badge: 'verified',
    badgeText: 'VERIFICADA',
    ctaText: 'Ayudar a Sofía',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80&auto=format',
    color: 'hope',
  },
  {
    name: 'Mateo',
    age: 8,
    diagnosis: 'Gaucher tipo 3',
    location: 'Valparaíso, Chile',
    goalAmount: '4.500.000',
    raisedAmount: '1.350.000',
    percentage: 30,
    donors: 312,
    daysLeft: 45,
    badge: 'verified',
    badgeText: 'VERIFICADA',
    ctaText: 'Apoyar a Mateo',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80&auto=format',
    color: 'trust',
  },
  {
    name: 'Lucía',
    age: 32,
    diagnosis: 'Esclerosis múltiple primaria progresiva',
    location: 'Concepción, Chile',
    goalAmount: '6.200.000',
    raisedAmount: '4.340.000',
    percentage: 70,
    donors: 1203,
    daysLeft: 7,
    badge: 'urgent',
    badgeText: 'URGENTE',
    ctaText: 'Ayudar a Lucía',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80&auto=format',
    color: 'urgent',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function FeaturedCampaigns() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <Section id="campanas" background="white">
      <div ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-accent font-semibold text-hope-500 uppercase tracking-widest text-sm mb-3">
            Campañas activas
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Familias que necesitan tu apoyo hoy
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Cada campaña ha pasado por nuestro protocolo de verificación médica
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {campaigns.map((c) => (
            <motion.div
              key={c.name}
              variants={cardVariants}
              className="bg-white rounded-card shadow-card border border-stone-100 overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={c.image}
                  alt={`Foto de ${c.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent" />
                <div className="absolute top-3 left-3">
                  <Badge variant={c.badge}>
                    <ShieldCheck className="w-3 h-3" />
                    {c.badgeText}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <p className="text-white font-display font-bold text-xl">
                    {c.name}, {c.age} años
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                {/* Diagnosis */}
                <div className="mb-4">
                  <span className="inline-block px-2.5 py-1 bg-trust-50 text-trust-700 rounded-pill text-xs font-accent font-medium">
                    {c.diagnosis}
                  </span>
                  <div className="flex items-center gap-1 mt-2 text-stone-400 text-xs">
                    <MapPin className="w-3 h-3" />
                    <span>{c.location}</span>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <ProgressBar percentage={c.percentage} color={c.badge === 'urgent' ? 'urgent' : 'hope'} />
                </div>

                {/* Stats row */}
                <div className="flex items-center justify-between text-sm mb-4">
                  <div className="flex items-center gap-1.5 text-stone-500">
                    <Users className="w-4 h-4 text-hope-400" />
                    <span className="font-accent font-semibold text-stone-700">{c.donors.toLocaleString('es-CL')}</span>
                    <span className="text-stone-400">donantes</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-stone-500">
                    <Clock className={`w-4 h-4 ${c.daysLeft <= 7 ? 'text-red-400' : 'text-stone-400'}`} />
                    <span className={`font-accent font-semibold ${c.daysLeft <= 7 ? 'text-red-600' : 'text-stone-700'}`}>
                      {c.daysLeft} días
                    </span>
                  </div>
                </div>

                {/* Amounts */}
                <div className="flex items-baseline justify-between mb-5">
                  <div>
                    <p className="text-xs text-stone-400 font-accent">Recaudado</p>
                    <p className="font-accent font-bold text-stone-800">${c.raisedAmount}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-stone-400 font-accent">Meta</p>
                    <p className="font-accent font-medium text-stone-500">${c.goalAmount}</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-auto">
                  <Button variant="primary" size="md" fullWidth href="#cta">
                    {c.ctaText}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* See all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center mt-10"
        >
          <a href="#" className="font-accent font-semibold text-hope-600 hover:text-hope-700 text-base underline underline-offset-4 transition-colors">
            Ver todas las campañas activas →
          </a>
        </motion.div>
      </div>
    </Section>
  )
}
