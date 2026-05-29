import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ShieldCheck, CheckCircle2, Stethoscope, Clock } from 'lucide-react'
import Section from '../components/layout/Section'
import Badge from '../components/ui/Badge'

const chips = [
  'Diagnóstico Documentado',
  'Centro Médico Verificado',
  'Costo Validado',
  'Tratamiento Confirmado',
  'Seguimiento Activo',
]

const checks = [
  'Historial clínico completo verificado',
  'Diagnóstico confirmado por especialista',
  'Centro médico registrado y activo',
  'Presupuesto de tratamiento validado',
  'Plan de seguimiento post-donación definido',
]

export default function MedicalValidation() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <Section id="validacion" background="white">
      <div ref={ref} className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-accent font-semibold text-trust-500 uppercase tracking-widest text-sm mb-3">
            Protocolo de verificación
          </p>
          <h2 className="font-display font-bold text-stone-800 mb-5" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Confianza respaldada por ciencia
          </h2>
          <p className="text-stone-500 text-lg leading-relaxed mb-8">
            No publicamos ninguna campaña sin validación médica independiente. Nuestro protocolo involucra
            a médicos especialistas de hospitales públicos y privados.
          </p>

          {/* Protocol chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {chips.map((chip, i) => (
              <motion.span
                key={chip}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                className="px-3 py-1.5 bg-trust-50 text-trust-700 border border-trust-100 rounded-pill text-sm font-accent font-medium"
              >
                {chip}
              </motion.span>
            ))}
          </div>

          {/* Stat */}
          <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl border border-stone-200">
            <div className="w-10 h-10 bg-hope-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-hope-600" />
            </div>
            <div>
              <p className="font-accent font-bold text-stone-800 text-sm">
                98.7% de precisión
              </p>
              <p className="text-stone-500 text-xs">en detección de irregularidades desde 2021</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Verification mockup card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="bg-white rounded-card shadow-card-hover border border-stone-100 p-6 relative overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-trust-100 rounded-xl flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-trust-600" />
                </div>
                <div>
                  <p className="font-accent font-semibold text-stone-800 text-sm">Expediente médico</p>
                  <p className="text-stone-400 text-xs">Caso #2024-0847</p>
                </div>
              </div>
              <Badge variant="verified">
                <ShieldCheck className="w-3 h-3" />
                Verificado
              </Badge>
            </div>

            {/* Checklist */}
            <div className="space-y-3 mb-6">
              {checks.map((check, i) => (
                <motion.div
                  key={check}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-trust-500 flex-shrink-0" />
                  <span className="text-stone-600 text-sm">{check}</span>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-trust-100 flex items-center justify-center">
                  <span className="text-xs font-accent font-bold text-trust-700">Dr</span>
                </div>
                <div>
                  <p className="text-xs font-accent font-semibold text-stone-700">Dr. María González</p>
                  <p className="text-xs text-stone-400">Especialista independiente</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-stone-400 text-xs">
                <Clock className="w-3.5 h-3.5" />
                <span>Verificado hace 2 días</span>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-trust-100 rounded-full opacity-60 blur-2xl pointer-events-none" />
          </div>

          {/* Second floating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.5 }}
            className="absolute -bottom-6 -left-6 bg-hope-500 text-white rounded-card shadow-cta p-4 max-w-[180px]"
          >
            <p className="font-accent font-bold text-2xl">72h</p>
            <p className="text-hope-100 text-xs mt-0.5">promedio de verificación</p>
          </motion.div>
        </motion.div>

      </div>
    </Section>
  )
}
