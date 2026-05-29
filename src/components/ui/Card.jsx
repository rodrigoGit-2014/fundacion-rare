export default function Card({ children, className = '', hoverable = false, padding = 'md' }) {
  const paddings = { sm: 'p-4', md: 'p-6', lg: 'p-8' }
  const hover = hoverable ? 'hover:shadow-card-hover hover:-translate-y-1 cursor-pointer' : ''

  return (
    <div className={`bg-white rounded-card shadow-card transition-all duration-300 ${paddings[padding]} ${hover} ${className}`}>
      {children}
    </div>
  )
}
