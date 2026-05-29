export default function Badge({ variant = 'verified', children, className = '' }) {
  const variants = {
    verified: 'bg-trust-100 text-trust-700 border border-trust-200',
    urgent: 'bg-red-100 text-red-700 border border-red-200 animate-pulse-slow',
    info: 'bg-warm-100 text-warm-700 border border-warm-200',
    success: 'bg-green-100 text-green-700 border border-green-200',
    hope: 'bg-hope-100 text-hope-700 border border-hope-200',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-xs font-accent font-semibold uppercase tracking-wide ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
