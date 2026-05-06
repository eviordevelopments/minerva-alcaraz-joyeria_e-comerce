"use client";

import { useWishlistStore } from "@/store/useWishlistStore";
import { ProductCard } from "@/components/ui/ProductCard";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  const { items } = useWishlistStore();

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div>
          <h1 className="text-ebano font-serif text-4xl md:text-6xl mb-4 leading-tight">Deseos</h1>
          <p className="text-plata text-[10px] uppercase tracking-[0.4em] font-light">Tu selección personal de herencia</p>
        </div>
        <span className="text-oro font-serif text-xl italic">{items.length} Piezas</span>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {items.map((product) => (
            <ProductCard 
              key={product.id} 
              id={product.id} 
              name={product.name} 
              price={product.price} 
              primaryImage={product.image} 
              category={product.category} 
            />
          ))}
        </div>
      ) : (
        <div className="py-32 text-center border border-dashed border-plata/20 rounded-sm">
          <Heart size={48} className="text-plata/30 mx-auto mb-8" />
          <p className="font-serif text-2xl text-ebano/40 italic mb-8">Aún no has guardado piezas favoritas.</p>
          <Link href="/joyas" className="px-12 py-4 bg-ebano text-hueso text-[10px] uppercase tracking-widest font-bold hover:bg-oro transition-all">
            Explorar Colecciones
          </Link>
        </div>
      )}
    </div>
  );
}
