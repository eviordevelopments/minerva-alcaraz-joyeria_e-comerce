"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  User, Package, RefreshCcw, Star, Share2, Mail, Settings, 
  Crown, LogOut, ChevronRight, Bell, ShieldCheck, Truck, 
  Gift, Heart, ExternalLink, Zap, Library, Plus, Trash2, Edit3, X
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useAlbumStore } from "@/store/useAlbumStore";
import { PERSONAL_ORDERS, SPECIAL_ALBUMS, ALL_PRODUCTS } from "@/data/products";

type Section = "perfil" | "pedidos" | "devoluciones" | "referidos" | "newsletter" | "resenas" | "circle" | "albums";

export default function DashboardPage() {
  const { user, logout, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<Section>("perfil");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!mounted || !user) return null;

  const isCircle = user.isCircleMember;

  const SidebarLink = ({ id, icon: Icon, label }: { id: Section, icon: any, label: string }) => (
    <button
      onClick={() => setActiveSection(id)}
      className={`w-full flex items-center justify-between px-6 py-4 transition-all duration-300 border-l-2 ${
        activeSection === id 
          ? "bg-oro/5 border-oro text-ebano font-medium" 
          : `border-transparent hover:bg-hueso ${isCircle ? "text-plata hover:text-hueso" : "text-ebano/60 hover:text-ebano"}`
      }`}
    >
      <div className="flex items-center gap-4">
        <Icon size={18} className={activeSection === id ? "text-oro" : ""} />
        <span className="text-[10px] uppercase tracking-[0.2em]">{label}</span>
      </div>
      {activeSection === id && <ChevronRight size={14} className="text-oro" />}
    </button>
  );

  return (
    <div className={`min-h-screen pt-20 ${isCircle ? "bg-ebano" : "bg-hueso"}`}>
      {/* Circle Exclusive Header Banner */}
      {isCircle && (
        <div className="bg-gradient-to-r from-oro/20 via-oro to-oro/20 py-2 text-center overflow-hidden">
          <div className="flex items-center justify-center gap-8 animate-infinite-scroll whitespace-nowrap">
            {[1, 2, 3].map(i => (
              <p key={i} className="text-[9px] uppercase tracking-[0.4em] text-ebano font-bold">
                Miembro Platinum Circle · Envíos Gratis Ilimitados · Acceso Anticipado a Colecciones de Autor
              </p>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar */}
          <aside className={`w-full lg:w-80 flex-shrink-0 ${isCircle ? "bg-ebano/50 border-white/5" : "bg-white border-plata/10"} border shadow-sm rounded-sm overflow-hidden`}>
            <div className={`p-8 text-center border-b ${isCircle ? "border-white/5" : "border-plata/10"}`}>
              <div className="relative inline-block mb-4">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-serif ${isCircle ? "bg-oro text-ebano shadow-2xl shadow-oro/20" : "bg-plata/10 text-plata"}`}>
                  {user.name.charAt(0)}
                </div>
                {isCircle && (
                  <div className="absolute -bottom-1 -right-1 bg-ebano p-1.5 rounded-full border border-oro">
                    <Crown size={14} className="text-oro" />
                  </div>
                )}
              </div>
              <h2 className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"}`}>{user.name}</h2>
              <p className="text-[9px] uppercase tracking-[0.2em] text-oro mt-1">
                {isCircle ? `The Circle · ${user.memberTier}` : "Cliente Valorado"}
              </p>
            </div>

            <div className="py-4">
              <SidebarLink id="perfil" icon={User} label="Perfil y Cuenta" />
              <SidebarLink id="pedidos" icon={Package} label="Mis Pedidos" />
              <SidebarLink id="albums" icon={Library} label="Álbumes Especiales" />
              <SidebarLink id="circle" icon={Crown} label="The Circle Hub" />
              <SidebarLink id="devoluciones" icon={RefreshCcw} label="Devoluciones" />
              <SidebarLink id="resenas" icon={Star} label="Mis Reseñas" />
              <SidebarLink id="referidos" icon={Share2} label="Referidos" />
              <SidebarLink id="newsletter" icon={Mail} label="Preferencias" />
              
              <button
                onClick={() => { logout(); router.push("/"); }}
                className="w-full flex items-center gap-4 px-6 py-8 text-red-400 hover:text-red-500 transition-colors border-t border-plata/10 mt-4"
              >
                <LogOut size={18} />
                <span className="text-[10px] uppercase tracking-[0.2em]">Cerrar Sesión</span>
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {activeSection === "perfil" && (
              <div className="space-y-12">
                <section className={`${isCircle ? "bg-ebano/30 border-white/5" : "bg-white border-plata/10"} border p-8 rounded-sm`}>
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-plata/10">
                    <h4 className={`text-[11px] uppercase tracking-[0.3em] font-bold ${isCircle ? "text-oro" : "text-ebano"}`}>Información de Perfil</h4>
                    <button className="text-[9px] uppercase tracking-widest text-oro hover:text-ebano">Editar</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-1">
                      <p className={`text-[9px] uppercase tracking-widest mb-1 ${isCircle ? "text-plata" : "text-ebano/40"}`}>Nombre</p>
                      <p className={`text-sm ${isCircle ? "text-hueso" : "text-ebano"}`}>{user.name}</p>
                    </div>
                    <div className="space-y-1">
                      <p className={`text-[9px] uppercase tracking-widest mb-1 ${isCircle ? "text-plata" : "text-ebano/40"}`}>Email</p>
                      <p className={`text-sm ${isCircle ? "text-hueso" : "text-ebano"}`}>{user.email}</p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeSection === "pedidos" && (
              <div className="space-y-8">
                <h3 className={`font-serif text-3xl ${isCircle ? "text-hueso" : "text-ebano"}`}>Mis Pedidos</h3>
                <div className="space-y-6">
                  {PERSONAL_ORDERS.map((order) => (
                    <div key={order.id} className={`${isCircle ? "bg-white/5 border-white/5" : "bg-white border-plata/10"} border p-6 rounded-sm flex gap-8`}>
                      <div className="w-24 h-32 relative bg-plata/10 overflow-hidden">
                        <Image src={order.primaryImage} alt={order.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-oro font-bold">{order.orderStatus}</span>
                          <h4 className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"}`}>{order.name}</h4>
                        </div>
                        <p className={`font-medium ${isCircle ? "text-oro" : "text-ebano"}`}>${order.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "albums" && <AlbumSection isCircle={isCircle} />}
            {activeSection === "devoluciones" && <ReturnsSection isCircle={isCircle} />}
            {activeSection === "resenas" && <ReviewsSection isCircle={isCircle} />}
            {activeSection === "referidos" && <ReferralsSection isCircle={isCircle} />}
            {activeSection === "newsletter" && <PreferencesSection isCircle={isCircle} />}
          </main>
        </div>
      </div>
    </div>
  );
}

function AlbumSection({ isCircle }: { isCircle: boolean }) {
  const { albums, createAlbum, deleteAlbum } = useAlbumStore();
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      createAlbum(newName, newDesc);
      setNewName("");
      setNewDesc("");
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <h3 className={`font-serif text-3xl ${isCircle ? "text-hueso" : "text-ebano"}`}>Mis Álbumes Personales</h3>
        <button onClick={() => setIsCreating(true)} className="px-6 py-3 bg-oro text-ebano text-[10px] uppercase tracking-widest font-bold hover:bg-hueso transition-all">
          <Plus size={16} className="inline mr-2" /> Crear Nuevo
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} className={`p-8 border ${isCircle ? "bg-ebano/80 border-oro/30" : "bg-white border-plata/20"}`}>
          <div className="space-y-6">
            <input 
              type="text" value={newName} onChange={(e) => setNewName(e.target.value)} required placeholder="Nombre del Álbum"
              className={`w-full bg-transparent border-b py-2 focus:outline-none focus:border-oro ${isCircle ? "text-hueso border-white/20" : "text-ebano border-plata/30"}`}
            />
            <div className="flex justify-end gap-4">
              <button type="button" onClick={() => setIsCreating(false)} className="text-[10px] uppercase tracking-widest text-plata">Cancelar</button>
              <button type="submit" className="px-6 py-2 bg-ebano text-hueso text-[10px] uppercase tracking-widest font-bold hover:bg-oro hover:text-ebano transition-all">Guardar</button>
            </div>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {albums.map((album) => (
          <div key={album.id} className={`${isCircle ? "bg-white/5 border-white/10" : "bg-white border-plata/10"} border p-6 rounded-sm group relative`}>
            <button onClick={() => deleteAlbum(album.id)} className="absolute top-4 right-4 text-plata hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
            <h4 className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"}`}>{album.name}</h4>
            <p className={`text-[10px] font-light mt-2 ${isCircle ? "text-plata" : "text-ebano/60"}`}>{album.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReturnsSection({ isCircle }: { isCircle: boolean }) {
  return (
    <div className="space-y-8">
      <h3 className={`font-serif text-3xl ${isCircle ? "text-hueso" : "text-ebano"}`}>Devoluciones</h3>
      <div className={`${isCircle ? "bg-white/5 border-white/5" : "bg-white border-plata/10"} border p-12 rounded-sm text-center`}>
        <RefreshCcw size={48} className="text-oro mx-auto mb-6 opacity-30" />
        <p className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"} mb-2`}>No tienes devoluciones activas</p>
      </div>
    </div>
  );
}

function ReviewsSection({ isCircle }: { isCircle: boolean }) {
  return (
    <div className="space-y-8">
      <h3 className={`font-serif text-3xl ${isCircle ? "text-hueso" : "text-ebano"}`}>Mis Reseñas</h3>
      <div className={`${isCircle ? "bg-white/5 border-white/5" : "bg-white border-plata/10"} border p-12 rounded-sm text-center`}>
        <Star size={48} className="text-oro mx-auto mb-6 opacity-30" />
        <p className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"} mb-2`}>Aún no has dejado reseñas</p>
      </div>
    </div>
  );
}

function ReferralsSection({ isCircle }: { isCircle: boolean }) {
  return (
    <div className="space-y-8">
      <h3 className={`font-serif text-3xl ${isCircle ? "text-hueso" : "text-ebano"}`}>Programa de Referidos</h3>
      <div className={`${isCircle ? "bg-white/5 border-white/5" : "bg-white border-plata/10"} border p-12 rounded-sm text-center`}>
        <Share2 size={48} className="text-oro mx-auto mb-6 opacity-30" />
        <p className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"} mb-2`}>Tu código: MINERVA-EMI-2026</p>
      </div>
    </div>
  );
}

function PreferencesSection({ isCircle }: { isCircle: boolean }) {
  return (
    <div className="space-y-8">
      <h3 className={`font-serif text-3xl ${isCircle ? "text-hueso" : "text-ebano"}`}>Preferencias</h3>
      <div className={`${isCircle ? "bg-white/5 border-white/5" : "bg-white border-plata/10"} border p-12 rounded-sm text-center`}>
        <Mail size={48} className="text-oro mx-auto mb-6 opacity-30" />
        <p className={`font-serif text-xl ${isCircle ? "text-hueso" : "text-ebano"} mb-2`}>Suscripción activa al boletín</p>
      </div>
    </div>
  );
}
