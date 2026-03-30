/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Printer, 
  Pencil, 
  Gamepad2, 
  Scissors, 
  MapPin, 
  Phone, 
  Instagram, 
  Mail, 
  MessageCircle,
  CheckCircle2,
  Users,
  GraduationCap,
  Home,
  Clock,
  Heart
} from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_LINK = "https://wa.me/34600000000"; // Placeholder
const GOOGLE_MAPS_LINK = "https://www.google.com/maps/search/Bolboreta+Santa+Cruz+Oleiros";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] text-slate-800 font-sans selection:bg-salmon-100 selection:text-salmon-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-salmon-400 rounded-full flex items-center justify-center text-white font-bold italic">B</div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Bolboreta <span className="text-salmon-400">Santa Cruz</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#servicios" className="hover:text-salmon-400 transition-colors">Servicios</a>
            <a href="#nosotros" className="hover:text-salmon-400 transition-colors">Nosotros</a>
            <a href="#ubicacion" className="hover:text-salmon-400 transition-colors">Ubicación</a>
          </div>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all hover:scale-105 shadow-sm"
          >
            <MessageCircle size={18} />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Tu papelería de confianza en <span className="text-salmon-400 underline decoration-salmon-200 underline-offset-8">Santa Cruz</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
                Material escolar, fotocopias, juegos educativos y chuches. Todo lo que necesitas para el cole y el día a día, con el trato cercano que te mereces.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href={WHATSAPP_LINK}
                  className="w-full sm:w-auto bg-salmon-400 hover:bg-salmon-500 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-salmon-200 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={24} />
                  Escríbenos por WhatsApp
                </a>
                <a 
                  href="tel:+34981000000"
                  className="w-full sm:w-auto bg-white border-2 border-slate-200 hover:border-salmon-200 text-slate-700 px-8 py-4 rounded-2xl text-lg font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Llamar ahora
                </a>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-salmon-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">¿En qué podemos ayudarte hoy?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Ofrecemos servicios completos para estudiantes, familias y profesionales del barrio.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Impresión y Fotocopias",
                desc: "Impresiones en B/N y color, fotocopias rápidas y de calidad para tus apuntes o documentos.",
                icon: <Printer className="text-blue-500" size={32} />,
                color: "bg-blue-50"
              },
              {
                title: "Material Escolar",
                desc: "Papelería bonita, mochilas, estuches y todo el material necesario para el curso escolar.",
                icon: <Pencil className="text-salmon-400" size={32} />,
                color: "bg-salmon-50"
              },
              {
                title: "Juegos y Cuentos",
                desc: "Selección de juegos educativos y cuentos infantiles para fomentar la creatividad y el aprendizaje.",
                icon: <Gamepad2 className="text-purple-500" size={32} />,
                color: "bg-purple-50"
              },
              {
                title: "Encuadernación",
                desc: "Escaneado de documentos y encuadernación en espiral para tus trabajos y proyectos.",
                icon: <Scissors className="text-emerald-500" size={32} />,
                color: "bg-emerald-50"
              },
              {
                title: "Chuches y Snacks",
                desc: "El rincón favorito de los más peques (y no tan peques) con una gran variedad de chuches.",
                icon: <Heart className="text-salmon-400" size={32} />,
                color: "bg-salmon-50"
              },
              {
                title: "Servicio Personalizado",
                desc: "¿Buscas algo específico? Te ayudamos a encontrarlo o lo pedimos por ti.",
                icon: <Users className="text-orange-500" size={32} />,
                color: "bg-orange-50"
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl border border-slate-100 hover:border-slate-200 transition-all shadow-sm hover:shadow-md"
              >
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="nosotros" className="py-24 bg-salmon-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">¿Por qué elegir Bolboreta Santa Cruz?</h2>
              <div className="space-y-6">
                {[
                  { title: "Cercanía y Confianza", desc: "Somos tus vecinos. Conocemos tus necesidades y te asesoramos de forma personal." },
                  { title: "Rapidez en Impresiones", desc: "Envíanos tus archivos y los tendremos listos para cuando pases por la tienda." },
                  { title: "Todo en un mismo sitio", desc: "Desde el material del cole hasta el regalo de cumple o las chuches del viernes." },
                  { title: "Trato Personalizado", desc: "Si no tenemos algo, lo buscamos. Tu satisfacción es nuestra prioridad." }
                ].map((prop, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="text-salmon-400" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{prop.title}</h4>
                      <p className="text-slate-600">{prop.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3">
                <img 
                  src="https://picsum.photos/seed/stationery/800/800" 
                  alt="Interior de la papelería" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl -rotate-3 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-salmon-100 rounded-full flex items-center justify-center text-salmon-400">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Horario de Barrio</p>
                    <p className="font-bold text-slate-900">Abiertos cuando nos necesitas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pensado para ti</h2>
            <p className="text-slate-600">Damos servicio a toda la comunidad de Santa Cruz y alrededores.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Familias", icon: <Home size={32} /> },
              { label: "Estudiantes", icon: <GraduationCap size={32} /> },
              { label: "Profesores", icon: <Pencil size={32} /> },
              { label: "Vecinos", icon: <Users size={32} /> }
            ].map((item, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 mx-auto bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-salmon-400 group-hover:text-white transition-all mb-4">
                  {item.icon}
                </div>
                <p className="font-bold text-slate-900">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Lo que dicen nuestros vecinos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "María G.", text: "La mejor papelería de Santa Cruz. Siempre me sacan de un apuro con las impresiones de última hora para el cole.", role: "Madre de 2 niños" },
              { name: "Carlos R.", text: "Trato inmejorable. Tienen material de papelería precioso y muy original. Un gusto comprar aquí.", role: "Estudiante" },
              { name: "Lucía S.", text: "Muy amables y rápidos. Además, a mis hijos les encanta venir por los juegos educativos y, por supuesto, las chuches.", role: "Vecina de Oleiros" }
            ].map((t, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="italic mb-6 text-slate-300">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-slate-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="ubicacion" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">¿Dónde estamos?</h2>
              <p className="text-lg text-slate-600 mb-8">
                Ven a visitarnos al corazón de Santa Cruz. Estamos muy cerca de ti, en una zona de fácil acceso.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-4">
                  <MapPin className="text-salmon-400 shrink-0" size={24} />
                  <div>
                    <p className="font-bold text-slate-900">Dirección:</p>
                    <p className="text-slate-600">Francisco Comesaña, 3 local 1<br />(Entrada por Santiago Álvarez)<br />15179 Santa Cruz, Oleiros, A Coruña</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-salmon-400 shrink-0" size={24} />
                  <div>
                    <p className="font-bold text-slate-900">Horario:</p>
                    <p className="text-slate-600">Lunes a Viernes: 09:00 - 14:00 | 16:30 - 20:00<br />Sábados: 10:00 - 13:30</p>
                  </div>
                </div>
              </div>
              <a 
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all"
              >
                <MapPin size={20} />
                Cómo llegar
              </a>
            </div>
            <div className="h-[400px] bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200">
              {/* Simulated Map */}
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/600')] bg-cover bg-center grayscale opacity-50"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-4 rounded-2xl shadow-2xl flex flex-col items-center gap-2 animate-bounce">
                  <div className="w-10 h-10 bg-salmon-400 rounded-full flex items-center justify-center text-white">
                    <MapPin size={24} />
                  </div>
                  <p className="text-xs font-bold text-slate-900">Bolboreta</p>
                </div>
              </div>
              <div className="absolute bottom-4 right-4">
                <a 
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-bold text-slate-900 shadow-sm border border-slate-200"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-salmon-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">¿Necesitas imprimir algo o buscas un regalo especial?</h2>
          <p className="text-xl text-salmon-100 mb-12 max-w-2xl mx-auto">
            Estamos a un mensaje de distancia. Contacta con nosotros y te ayudaremos encantados.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={WHATSAPP_LINK}
              className="w-full sm:w-auto bg-white text-salmon-400 px-10 py-5 rounded-2xl text-xl font-bold shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-3"
            >
              <MessageCircle size={28} />
              WhatsApp Directo
            </a>
            <a 
              href="tel:+34981000000"
              className="w-full sm:w-auto bg-salmon-500 text-white border-2 border-salmon-300 px-10 py-5 rounded-2xl text-xl font-bold transition-all hover:bg-salmon-600 flex items-center justify-center gap-3"
            >
              <Phone size={24} />
              Llámanos
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-salmon-400 rounded-full flex items-center justify-center text-white font-bold italic">B</div>
                <span className="text-xl font-bold tracking-tight text-slate-900">Bolboreta Santa Cruz</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                Tu papelería de barrio en Santa Cruz (Oleiros). Comprometidos con el servicio local y el trato personalizado desde hace años.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Contacto</h4>
              <ul className="space-y-4 text-slate-600">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-salmon-400" />
                  <span>981 00 00 00</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-salmon-400" />
                  <span>hola@bolboretasantacruz.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram size={18} className="text-salmon-400" />
                  <span>@bolboretasantacruz</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-600 text-sm">
                <li><a href="#" className="hover:text-salmon-400">Aviso Legal</a></li>
                <li><a href="#" className="hover:text-salmon-400">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-salmon-400">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} Bolboreta Santa Cruz. Todos los derechos reservados.</p>
            <p className="mt-2 text-xs">Diseñado con ❤️ para el comercio local de Oleiros.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Mobile) */}
      <a 
        href={WHATSAPP_LINK}
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl md:hidden animate-bounce"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}
