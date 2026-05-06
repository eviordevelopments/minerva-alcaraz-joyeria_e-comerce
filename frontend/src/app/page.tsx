"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="bg-hueso overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-ebano">
        <div className="absolute inset-0 opacity-40">
          <Image 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80" 
            alt="Hero Background" 
            fill 
            className="object-cover" 
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
          <h1 className="text-hueso font-serif text-5xl md:text-8xl font-light tracking-wider leading-tight">
            La Herencia <br/> del <span className="italic">Detalle</span>
          </h1>
          <p className="text-hueso/80 text-xs md:text-sm uppercase tracking-[0.4em] font-light max-w-2xl mx-auto leading-loose">
            Explora una colección donde la artesanía tradicional se encuentra con el diseño contemporáneo de vanguardia.
          </p>
          <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/joyas" className="px-12 py-5 bg-oro text-ebano text-[11px] uppercase tracking-[0.3em] font-bold hover:bg-hueso transition-all duration-500 shadow-2xl">
              Explorar Colecciones
            </Link>
            <Link href="/nosotros" className="px-12 py-5 border border-hueso/30 text-hueso text-[11px] uppercase tracking-[0.3em] hover:bg-hueso hover:text-ebano transition-all duration-500">
              Nuestra Historia
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
          <p className="text-[8px] uppercase tracking-[0.5em] text-hueso">Deslizar</p>
          <div className="w-px h-20 bg-gradient-to-b from-hueso to-transparent" />
        </div>
      </section>

      {/* Featured Collections Teaser */}
      <section className="py-32 px-4 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-ebano font-serif text-4xl md:text-6xl mb-8 leading-tight">Curaduría de <br/> Autor</h2>
            <p className="text-plata text-sm font-light leading-relaxed">
              Cada pieza en Minerva Alcaraz es el resultado de cientos de horas de diseño y perfeccionamiento artesanal, utilizando materiales de la más alta pureza.
            </p>
          </div>
          <Link href="/joyas" className="group flex items-center gap-4 text-ebano text-[10px] uppercase tracking-[0.3em] font-bold border-b border-ebano pb-2 hover:text-oro hover:border-oro transition-all">
            Ver todas las piezas <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Etérea", desc: "La ligereza del diamante en suspensión.", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80" },
            { name: "Bosque", desc: "Esmeraldas profundas y oro texturizado.", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80" },
            { name: "Chai", desc: "Geometría minimalista para el diario.", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80" }
          ].map((col, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden bg-ebano mb-6">
                <Image src={col.img} alt={col.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-ebano/20 group-hover:bg-ebano/0 transition-colors" />
              </div>
              <h3 className="font-serif text-2xl text-ebano mb-2">{col.name}</h3>
              <p className="text-[10px] uppercase tracking-widest text-plata">{col.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
