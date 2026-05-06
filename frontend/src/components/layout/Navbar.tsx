"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Search, Menu, X, User, Crown, Heart } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-ebano/90 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-8"}`}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Links */}
        <div className="hidden lg:flex items-center space-x-10">
          <Link href="/joyas" className="text-[10px] uppercase tracking-[0.3em] text-hueso hover:text-oro transition-colors font-medium">Joyas</Link>
          <Link href="/nosotros" className="text-[10px] uppercase tracking-[0.3em] text-hueso hover:text-oro transition-colors font-medium">Nosotros</Link>
          <Link href="/personalizados" className="text-[10px] uppercase tracking-[0.3em] text-hueso hover:text-oro transition-colors font-medium">Custom</Link>
        </div>

        {/* Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 group">
          <div className="w-10 h-10 relative">
            <Image src="/logo.png" alt="Minerva Alcaraz" fill className="object-contain brightness-0 invert" />
          </div>
          <span className="font-serif text-xl md:text-2xl tracking-[0.2em] text-hueso uppercase hidden sm:block">Minerva Alcaraz</span>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center space-x-6 sm:space-x-8">
          <Link href="/wishlist" className="text-hueso hover:text-oro transition-colors relative group">
            <Heart size={20} strokeWidth={1.5} />
          </Link>
          
          <Link href={isAuthenticated ? "/dashboard" : "/login"} className="text-hueso hover:text-oro transition-colors group relative">
            {isAuthenticated && user?.isCircleMember ? (
              <div className="relative">
                <Crown size={22} strokeWidth={1.5} className="text-oro animate-pulse" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-oro rounded-full shadow-[0_0_8px_#CBB67B]" />
              </div>
            ) : (
              <User size={20} strokeWidth={1.5} />
            )}
          </Link>

          <button className="text-hueso hover:text-oro transition-colors">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
          
          <button className="lg:hidden text-hueso" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
