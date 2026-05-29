import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

export default function CounterNumber({ end, prefix = '', suffix = '', decimals = 0, duration = 2.5 }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <span ref={ref}>
      {inView ? (
        <CountUp
          start={0}
          end={end}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
          duration={duration}
          separator="."
        />
      ) : (
        <span>{prefix}0{suffix}</span>
      )}
    </span>
  )
}
