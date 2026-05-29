export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'right',
  children,
  onClick,
  href,
  className = '',
  ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-accent font-600 rounded-pill transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hope-500 focus-visible:ring-offset-2 cursor-pointer select-none'

  const variants = {
    primary: 'bg-hope-500 hover:bg-hope-600 text-white shadow-cta hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'border-2 border-hope-500 text-hope-600 hover:bg-hope-50 hover:-translate-y-0.5 active:translate-y-0',
    ghost: 'text-trust-600 hover:bg-trust-50 hover:-translate-y-0.5 active:translate-y-0',
    white: 'bg-white text-stone-800 hover:bg-stone-50 shadow-card hover:-translate-y-0.5 active:translate-y-0',
    'white-outline': 'border-2 border-white text-white hover:bg-white hover:text-trust-700 transition-colors',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`

  const content = (
    <>
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </>
  )

  if (href) {
    return <a href={href} className={classes} {...props}>{content}</a>
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  )
}
