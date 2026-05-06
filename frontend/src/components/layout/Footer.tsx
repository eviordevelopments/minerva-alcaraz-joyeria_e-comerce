import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bosque text-plata pt-24 pb-12 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* Brand Info */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 relative brightness-0 invert opacity-80">
                <Image src="/logo.png" alt="Minerva Alcaraz" fill className="object-contain" />
              </div>
              <span className="font-serif text-lg tracking-widest text-hueso uppercase">Minerva Alcaraz</span>
            </Link>
            <p className="text-xs leading-relaxed font-light tracking-wide max-w-xs">
              Dedicados a la creación de joyería de autor que fusiona la herencia clásica con la innovación contemporánea.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-hueso font-serif text-sm tracking-widest uppercase">Explorar</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest">
              <li><Link href="/joyas" className="hover:text-oro transition-colors">Todas las Joyas</Link></li>
              <li><Link href="/nosotros" className="hover:text-oro transition-colors">Nuestra Historia</Link></li>
              <li><Link href="/the-circle" className="hover:text-oro transition-colors">The Circle</Link></li>
              <li><Link href="/cuidados" className="hover:text-oro transition-colors">Cuidado de Piezas</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-8">
            <h4 className="text-hueso font-serif text-sm tracking-widest uppercase">Atención</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest">
              <li><Link href="/tallas" className="hover:text-oro transition-colors">Guía de Tallas</Link></li>
              <li><Link href="/envios" className="hover:text-oro transition-colors">Envíos y Entregas</Link></li>
              <li><Link href="/contacto" className="hover:text-oro transition-colors">Contacto Directo</Link></li>
              <li><Link href="/politica-devoluciones" className="hover:text-oro transition-colors">Devoluciones</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-hueso font-serif text-sm tracking-widest uppercase">Conectar</h4>
            <div className="flex gap-6 text-hueso">
              <Instagram size={20} className="hover:text-oro cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-oro cursor-pointer transition-colors" />
              <Mail size={20} className="hover:text-oro cursor-pointer transition-colors" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-oro font-bold">Suscríbete al Archivo</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-widest opacity-50 font-light">
          <p>© 2026 Minerva Alcaraz Joyería. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/terminos">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
