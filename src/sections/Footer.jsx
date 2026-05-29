import { Heart, Instagram, Linkedin, Youtube, Twitter } from 'lucide-react'

function LogoMark() {
  return (
    <div className="flex items-center gap-3.5">
      {/* Pill monogram — dark version */}
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{
          background: '#E8621A',
          borderRadius: 9999,
          padding: '10px 20px',
        }}
      >
        <span
          className="font-display italic leading-none tracking-[-0.03em]"
          style={{ fontSize: 28, color: '#ffffff' }}
        >
          fr
        </span>
      </div>

      {/* Wordmark: dos líneas */}
      <div className="flex flex-col leading-none gap-1">
        <span
          className="font-accent font-medium tracking-[0.10em] uppercase"
          style={{ fontSize: 10, color: '#5EEAD4' }}
        >
          fundación
        </span>
        <span
          className="font-display italic tracking-[-0.03em] leading-none text-white"
          style={{ fontSize: 30 }}
        >
          rare
        </span>
      </div>
    </div>
  )
}

const links = {
  Plataforma: ['Cómo funciona', 'Campañas', 'Verificación médica', 'Transparencia'],
  Nosotros: ['Quiénes somos', 'Equipo', 'Blog', 'Prensa'],
  Legal: ['Términos de uso', 'Privacidad', 'Política anticorrupción'],
  Contacto: ['hola@fundacionrare.cl', '+56 9 1234 5678', 'Santiago, Chile'],
}

const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Youtube, label: 'YouTube' },
  { icon: Twitter, label: 'X (Twitter)' },
]

export default function Footer() {
  return (
    <footer className="bg-trust-900 text-trust-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top */}
        <div className="py-14 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <LogoMark />
            </div>
            <p className="font-display italic text-trust-300 text-sm leading-relaxed mb-6">
              "Porque cada vida rara es extraordinaria."
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-trust-800 hover:bg-hope-500 text-trust-300 hover:text-white rounded-lg flex items-center justify-center transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="font-accent font-semibold text-white text-sm uppercase tracking-wider mb-4">
                {category}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-trust-400 hover:text-white text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-trust-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-trust-500 text-sm">
            © 2025 Fundación Rare · Con amor desde Chile · Reconocida por el Ministerio de Salud
          </p>
          <div className="flex items-center gap-1.5 text-trust-500 text-sm">
            <span>Hecho con</span>
            <Heart className="w-3.5 h-3.5 text-hope-400 fill-hope-400" />
            <span>por familias, para familias</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
