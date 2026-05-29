import { Heart, Instagram, Linkedin, Youtube, Twitter } from 'lucide-react'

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
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-hope-500 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-display font-semibold text-white text-lg">
                fundación <span className="text-hope-400">rare</span>
              </span>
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
            © 2024 Fundación Rare · Con amor desde Chile · Reconocida por el Ministerio de Salud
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
