export default function Avatar({ src, alt, size = 'md', initials, ring = false, ringColor = 'hope' }) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg',
  }

  const rings = {
    hope: 'ring-2 ring-hope-300 ring-offset-2',
    trust: 'ring-2 ring-trust-300 ring-offset-2',
    white: 'ring-2 ring-white ring-offset-0',
  }

  const ringClass = ring ? rings[ringColor] : ''

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizes[size]} rounded-full object-cover flex-shrink-0 ${ringClass}`}
      />
    )
  }

  return (
    <div className={`${sizes[size]} rounded-full bg-hope-100 text-hope-700 font-accent font-semibold flex items-center justify-center flex-shrink-0 ${ringClass}`}>
      {initials}
    </div>
  )
}
