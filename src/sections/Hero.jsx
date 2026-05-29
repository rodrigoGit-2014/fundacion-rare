import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Users, Percent } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } }),
}

const trustItems = [
  { icon: Users, text: '340+ familias apoyadas' },
  { icon: ShieldCheck, text: 'Verificación médica en cada campaña' },
  { icon: Percent, text: '0% comisión de plataforma' },
]

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#FEF3EE] via-[#FAFAF7] to-[#F0FDFA] flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Copy */}
          <div className="order-2 lg:order-1">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate="visible"
            >
              <Badge variant="verified" className="mb-6">
                <ShieldCheck className="w-3 h-3" />
                Plataforma verificada médicamente
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={0.15}
              initial="hidden"
              animate="visible"
              className="heading-display text-stone-800 text-balance mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.75rem)' }}
            >
              Hay madres que han caminado{' '}
              <span className="text-hope-500">cientos de kilómetros.</span>
              <br className="hidden sm:block" />
              <span className="italic text-stone-700" style={{ fontSize: 'clamp(2rem, 4.2vw, 3.2rem)' }}>
                Nosotros existimos para que ninguna{' '}
                tenga que hacerlo sola.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={0.30}
              initial="hidden"
              animate="visible"
              className="text-lg text-stone-600 leading-relaxed mb-8 max-w-lg"
            >
              Hay familias que recorren hospitales sin respuesta, que se endeudan sin saber
              a quién creerle, que luchan solas contra diagnósticos que pocos entienden.
              Fundación Rare existe para que esa soledad termine aquí.{' '}
              <span className="font-medium text-stone-700">Transparencia total. Verificación médica real. Comunidad que acompaña.</span>
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={0.45}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <Button variant="primary" size="lg" href="#campanas" icon={<ArrowRight className="w-5 h-5" />}>
                Ver historias activas
              </Button>
              <Button variant="secondary" size="lg" href="#como-funciona">
                Cómo funciona
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={fadeUp}
              custom={0.60}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              {trustItems.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-stone-500 text-sm">
                  <Icon className="w-4 h-4 text-hope-500 flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main image */}
              <div className="animate-float relative rounded-card overflow-hidden shadow-hero-img aspect-[4/5] lg:aspect-[3/4] texture-grain">
                <img
                  src="/hero-img.png"
                  alt="Una madre camina cientos de kilómetros por la carretera para salvar a su hijo. Detrás de cada paso hay amor y una lucha invisible."
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-stone-900/10 to-transparent" />
              </div>

              {/* Floating card: donantes */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5, type: 'spring', stiffness: 200 }}
                className="animate-float-delay absolute -bottom-4 -left-4 lg:-left-8 bg-white rounded-card shadow-card-hover p-4 flex items-center gap-3 max-w-[200px]"
              >
                <div className="w-10 h-10 bg-hope-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">❤️</span>
                </div>
                <div>
                  <p className="font-accent font-bold text-stone-800 text-sm">+847 donantes</p>
                  <p className="text-stone-500 text-xs">solo esta semana</p>
                </div>
              </motion.div>

              {/* Floating card: verified */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.5, type: 'spring', stiffness: 200 }}
                className="absolute -top-4 -right-4 lg:-right-8 bg-trust-700 text-white rounded-card shadow-card-hover p-3 flex items-center gap-2"
              >
                <ShieldCheck className="w-5 h-5 text-trust-200" />
                <div>
                  <p className="font-accent font-bold text-xs">Campaña Verificada</p>
                  <p className="text-trust-300 text-xs">Por médicos especialistas</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
