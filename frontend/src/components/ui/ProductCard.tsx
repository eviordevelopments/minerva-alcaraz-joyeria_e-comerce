"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, Library, Plus } from "lucide-react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAlbumStore } from "@/store/useAlbumStore";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  primaryImage: string;
  category: string;
}

export function ProductCard({ id, name, price, primaryImage, category }: ProductCardProps) {
  const [showAlbumMenu, setShowAlbumMenu] = useState(false);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { albums, addProductToAlbum } = useAlbumStore();
  
  const isFavorite = isInWishlist(id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault(); 
    toggleItem({ id, name, price, image: primaryImage, category });
  };

  const handleAddToAlbum = (e: React.MouseEvent, albumId: string) => {
    e.preventDefault();
    addProductToAlbum(albumId, id);
    setShowAlbumMenu(false);
  };

  return (
    <div className="group relative">
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-3">
        <button 
          onClick={handleWishlistClick}
          className="text-ebano hover:text-oro transition-colors bg-white/80 p-1.5 rounded-full backdrop-blur-sm"
        >
          <Heart size={18} className={isFavorite ? "fill-oro text-oro" : ""} />
        </button>
        
        <div className="relative">
          <button 
            onClick={(e) => { e.preventDefault(); setShowAlbumMenu(!showAlbumMenu); }}
            className="text-ebano hover:text-oro transition-colors bg-white/80 p-1.5 rounded-full backdrop-blur-sm"
          >
            <Library size={18} />
          </button>
          
          {showAlbumMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-plata/20 shadow-xl py-2 z-30 rounded-sm">
              <p className="px-4 py-2 text-[8px] uppercase tracking-widest text-plata border-b border-plata/10 mb-1">Agregar a Álbum</p>
              {albums.length > 0 ? (
                albums.map(album => (
                  <button
                    key={album.id}
                    onClick={(e) => handleAddToAlbum(e, album.id)}
                    className="w-full text-left px-4 py-2 text-[10px] text-ebano hover:bg-hueso hover:text-oro transition-colors"
                  >
                    {album.name}
                  </button>
                ))
              ) : (
                <Link href="/dashboard" className="block px-4 py-2 text-[10px] text-oro hover:underline">Crea un álbum primero</Link>
              )}
            </div>
          )}
        </div>
      </div>

      <Link href={`/producto/${id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-plata/10 mb-4">
          <Image 
            src={primaryImage} 
            alt={name} 
            fill 
            className="object-cover group-hover:scale-110 transition-transform duration-1000" 
          />
        </div>
        <h3 className="font-serif text-lg text-ebano mb-1">{name}</h3>
        <p className="text-[10px] uppercase tracking-widest text-plata mb-2">{category}</p>
        <p className="font-serif text-ebano">${price.toLocaleString()}</p>
      </Link>
    </div>
  );
}
