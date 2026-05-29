import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Lock, Percent, FileCheck } from 'lucide-react'
import Button from '../components/ui/Button'

const trustBadges = [
  { icon: Lock, text: 'Pago seguro con SSL' },
  { icon: Percent, text: 'Sin comisión de plataforma' },
  { icon: FileCheck, text: 'Deducible de impuestos' },
]

const words = ['La', 'rareza', 'de', 'una', 'enfermedad', 'no', 'debería', 'determinar', 'las', 'posibilidades', 'de', 'una', 'familia.']

export default function FinalCTA() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="cta" className="bg-trust-900 py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-trust-700/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-hope-500/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-accent font-semibold text-hope-400 uppercase tracking-widest text-sm mb-8"
        >
          Únete a la comunidad
        </motion.p>

        {/* Animated title: word-by-word */}
        <h2 className="font-display font-bold text-white mb-8 leading-tight" style={{ fontSize: 'clamp(1.875rem, 4vw, 3rem)' }}>
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-trust-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Únete a más de 8,000 personas que ya eligieron la transparencia.
          Dona hoy y cambia una historia real mañana.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <Button
            variant="primary"
            size="lg"
            href="#campanas"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            Donar ahora
          </Button>
          <Button variant="white-outline" size="lg" href="#como-funciona">
            Crear una campaña
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {trustBadges.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-trust-400 text-sm">
              <Icon className="w-4 h-4 text-trust-300" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
