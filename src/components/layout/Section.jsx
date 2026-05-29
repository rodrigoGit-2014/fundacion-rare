export default function Section({ id, background = 'white', className = '', children, container = true }) {
  const backgrounds = {
    white: 'bg-stone-50',
    warm: 'bg-warm-50',
    cream: 'bg-[#FFF5F0]',
    blue: 'bg-trust-700 text-white',
    dark: 'bg-trust-900 text-white',
    gradient: 'bg-gradient-to-br from-[#FFF5F0] via-trust-50 to-warm-50',
  }

  return (
    <section id={id} className={`py-20 md:py-28 ${backgrounds[background]} ${className}`}>
      {container ? (
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {children}
        </div>
      ) : children}
    </section>
  )
}
