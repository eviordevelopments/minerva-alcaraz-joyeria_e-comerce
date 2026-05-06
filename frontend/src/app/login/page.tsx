"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/dashboard");
      } else {
        setError("Credenciales inválidas. Por favor intente de nuevo.");
      }
    } catch (err) {
      setError("Ocurrió un error en la conexión.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-hueso pt-20 px-4">
      <div className="max-w-md w-full bg-white border border-plata/10 p-12 shadow-2xl space-y-10">
        <div className="text-center">
          <h2 className="text-3xl font-serif text-ebano mb-2 uppercase tracking-widest">Bienvenido</h2>
          <p className="text-[10px] uppercase tracking-widest text-plata">Accede a tu cuenta privada</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-6">
            <div className="relative group">
              <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-plata group-focus-within:text-oro transition-colors" size={18} />
              <input 
                type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="EMAIL"
                className="w-full bg-transparent border-b border-plata/20 py-4 pl-10 text-xs tracking-[0.2em] focus:outline-none focus:border-oro transition-all placeholder:text-plata/50 uppercase"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-plata group-focus-within:text-oro transition-colors" size={18} />
              <input 
                type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="CONTRASEÑA"
                className="w-full bg-transparent border-b border-plata/20 py-4 pl-10 pr-10 text-xs tracking-[0.2em] focus:outline-none focus:border-oro transition-all placeholder:text-plata/50 uppercase"
              />
            </div>
          </div>

          {error && <p className="text-[9px] text-red-500 uppercase tracking-widest text-center">{error}</p>}

          <button 
            type="submit" disabled={isLoading}
            className="w-full bg-ebano text-hueso py-5 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-oro transition-all duration-500 flex items-center justify-center gap-4"
          >
            {isLoading ? <Loader2 className="animate-spin" size={18} /> : "Iniciar Sesión"}
          </button>
        </form>

        <div className="pt-8 border-t border-plata/10 text-center">
          <p className="text-[9px] uppercase tracking-widest text-plata">¿Aún no eres miembro de The Circle?</p>
          <Link href="/the-circle" className="mt-4 inline-block text-[10px] uppercase tracking-widest text-oro font-bold border-b border-oro pb-1 hover:text-ebano hover:border-ebano transition-colors">Solicitar Acceso</Link>
        </div>
      </div>
    </div>
  );
}
