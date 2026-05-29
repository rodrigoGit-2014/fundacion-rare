import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function ProgressBar({ percentage, color = 'hope', showLabel = true }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  const colors = {
    hope: 'bg-hope-500',
    trust: 'bg-trust-500',
    warm: 'bg-warm-400',
    urgent: 'bg-red-500',
  }

  return (
    <div ref={ref}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-sm font-accent font-semibold text-stone-600">Recaudado</span>
          <span className="text-sm font-accent font-bold text-stone-800">{percentage}%</span>
        </div>
      )}
      <div className="h-2.5 bg-stone-200 rounded-pill overflow-hidden">
        <motion.div
          className={`h-full rounded-pill ${colors[color]}`}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${percentage}%` : 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
    </div>
  )
}
