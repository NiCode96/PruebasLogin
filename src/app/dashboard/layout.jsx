"use client";
import { useState, useEffect } from "react";
import { Michroma } from "next/font/google";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

import Image from "next/image";
import { useUser, useClerk } from "@clerk/nextjs";


const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
});

export default function DashboardLayout({ children }) {
  const [autenticado, setAutenticado] = useState(false);
  const [usuarioAutenticado, setUsuarioAutenticado] = useState("");
  const [rol, setRol] = useState("");
  const [open, setOpen] = useState(false);
  const [checkingLogin, setCheckingLogin] = useState(true);
  const [showExpirationWarning, setShowExpirationWarning] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  // Clerk hooks
  const { isSignedIn, user } = useUser();
  const clerk = useClerk();
  const navItemClass = (href) =>
    `${pathname && pathname.startsWith(href) ? "bg-white text-gray-900 shadow-sm" : "text-white/80 hover:bg-white/10 hover:text-white"} flex items-center gap-3 w-full rounded-lg px-4 py-3 transition-colors`;

  const Sidebar = () => (
    <>
      <div className="mb-6">
        <div className="text-center">
          <h1 className={`${michroma.className} text-3xl md:text-4xl font-extrabold tracking-wider text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]`}>
            Medify
          </h1>
          <h2 className={`${michroma.className} text-sm md:text-base tracking-wide text-white/80`}>
            Clínica en la Nube
          </h2>
        </div>
      </div>

      <nav>
        <div className="text-[10px] uppercase tracking-widest text-white/40 px-2 mb-2">Módulos</div>
        <ul className="flex flex-col gap-1">
          <li>
            <Link className={navItemClass("/dashboard/Calendario")} href="/dashboard/Calendario">
              Modulo Agenda
            </Link>
          </li>
          <li>
            <Link className={navItemClass("/dashboard/GestionAgendas")} href="/dashboard/GestionAgendas">
              Gestión de Agendas
            </Link>
          </li>
          <li>
            <Link className={navItemClass("/dashboard/GestionPaciente")} href="/dashboard/GestionPaciente">
              Ingreso de Pacientes
            </Link>
          </li>
          <li>
            <Link className={navItemClass("/dashboard/FichaClinica")} href="/dashboard/FichaClinica">
              Ficha Clinica
            </Link>
          </li>

        </ul>

        <div className="text-[10px] uppercase tracking-widest text-white/40 px-2 mt-6 mb-2">Ajustes</div>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              className={`flex items-center justify-between w-full rounded-lg px-4 py-3 text-left transition-colors ${open ? "bg-white text-gray-900" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
              onClick={() => setOpen(!open)}
              type="button"
            >
              <span className="flex items-center gap-3">
                Ajustes Página Web
              </span>
            </button>
            {open && (
              <ul className="ml-2 border-l border-white/10 pl-4 mt-2 flex flex-col gap-1">
                <li>
                  <Link className={navItemClass("/dashboard/EdicionTextos")} href="/dashboard/EdicionTextos">
                    Edición de Pagina Principal
                  </Link>
                </li>
                <li>
                  <Link className={navItemClass("/dashboard/Publicaciones")} href="/dashboard/Publicaciones">
                    Gestión de Publicaciones
                  </Link>
                </li>
              </ul>
            )}
          </li>
          {rol === "admin" && (
            <li>
              <Link className={navItemClass("/dashboard/registrarUsuario")} href="/dashboard/registrarUsuario">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM2 20a8 8 0 0 1 16 0"/></svg>
                Registrar Usuario
              </Link>
            </li>
          )}
        </ul>
      </nav>

      <div className="mt-8">
        <Link 
          href="/"
          className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-white hover:bg-white/[0.06] transition-all duration-300 shadow-sm"
        >
          Ver Página Principal
        </Link>
      </div>

      <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-white/80">{usuarioAutenticado || "Usuario"}</div>
            <div className="text-[11px] text-white/50">{rol || "usuario"}</div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-white text-sm font-medium hover:bg-blue-700 shadow transition"
          >
            Cerrar sesión
          </button>
        </div>
        <div className="mt-3 text-[11px] text-white/50">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              onChange={(e) => toggleSessionPersistence(!e.target.checked)}
              className="w-3 h-3 rounded"
            />
            Cerrar sesión al cerrar navegador
          </label>
        </div>
      </div>
    </>
  );

  useEffect(() => {
    // Si Clerk indica que hay sesión, usar esa info y omitir validación local
    if (isSignedIn) {
      try {
        const nombre = user?.firstName ? `${user.firstName}${user.lastName ? ' ' + user.lastName : ''}` : (user?.fullName || user?.primaryEmailAddress?.emailAddress || user?.emailAddresses?.[0]?.emailAddress || user?.email || "Usuario");
        setAutenticado(true);
        setUsuarioAutenticado(nombre);
        // no intentamos mapear roles desde Clerk aquí (si lo necesitas, ajustamos)
        setCheckingLogin(false);
        return; // omitir la validación por token local
      } catch (err) {
        console.error('Error leyendo user de Clerk', err);
      }
    }
    const checkAuthentication = async () => {
      const usuarioStr = localStorage.getItem("usuario");
      const token = localStorage.getItem("token");
      const sessionExpiry = localStorage.getItem("sessionExpiry");
      
      // Verificar si la sesión ha expirado
      if (sessionExpiry && new Date().getTime() > parseInt(sessionExpiry)) {
        console.log('⏰ Sesión expirada, limpiando datos...');
        handleLogout();
        setCheckingLogin(false);
        return;
      }
      
      if (usuarioStr && usuarioStr !== "undefined" && token) {
        try {
          // Validar token con el backend
          const response = await fetch('http://localhost:3001/auth/validate', {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          
          if (response.ok) {
            const userObj = JSON.parse(usuarioStr);
            setAutenticado(true);
            setUsuarioAutenticado(userObj.nombre || userObj.correo);
            setRol(userObj.rol || "");
            
            // Extender la sesión por 2 horas más
            const newExpiry = new Date().getTime() + (2 * 60 * 60 * 1000);
            localStorage.setItem("sessionExpiry", newExpiry.toString());
          } else {
            console.log('Token inválido, limpiando sesión...');
            handleLogout();
          }
        } catch (error) {
          console.error('Error validando token:', error);
          handleLogout();
        }
      } else {
        setAutenticado(false);
        setUsuarioAutenticado("");
        setRol("");
      }
      setCheckingLogin(false);
    };
    
    checkAuthentication();
    
    // Verificar expiración cada 5 minutos
    const interval = setInterval(() => {
      const sessionExpiry = localStorage.getItem("sessionExpiry");
      if (sessionExpiry) {
        const timeLeft = parseInt(sessionExpiry) - new Date().getTime();
        
        // Si quedan menos de 10 minutos, mostrar aviso
        if (timeLeft > 0 && timeLeft < 10 * 60 * 1000) {
          setShowExpirationWarning(true);
        }
        
        // Si ya expiró, cerrar sesión
        if (timeLeft <= 0) {
          console.log('Sesión expirada por intervalo...');
          handleLogout();
        }
      }
    }, 5 * 60 * 1000); // 5 minutos
    
    // Detectar cierre de ventana/pestaña
    const handleBeforeUnload = () => {
      // En navegadores modernos, usar sessionStorage en lugar de localStorage
      // para datos que deben eliminarse al cerrar el navegador
      const shouldClearOnClose = localStorage.getItem("clearSessionOnClose");
      if (shouldClearOnClose === "true") {
        localStorage.removeItem("usuario");
        localStorage.removeItem("token");
        localStorage.removeItem("sessionExpiry");
      }
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const handleLogout = () => {
    console.log('🚪 Cerrando sesión...');
    setAutenticado(false);
    setUsuarioAutenticado("");
    setRol("");
    
    // Limpiar todo el localStorage relacionado con la sesión
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
    localStorage.removeItem("sessionExpiry");

    // Cerrar sesión en Clerk si está disponible
    try {
      clerk?.signOut?.();
    } catch (err) {
      // no crítico
      console.warn('No se pudo cerrar sesión en Clerk:', err);
    }

    // Opcional: limpiar todo el localStorage
    // localStorage.clear();

    router.push("/dashboard");
  };

  const extenderSesion = () => {
    const newExpiry = new Date().getTime() + (2 * 60 * 60 * 1000);
    localStorage.setItem("sessionExpiry", newExpiry.toString());
    setShowExpirationWarning(false);
    console.log('⏰ Sesión extendida por 2 horas más');
  };

  const toggleSessionPersistence = (persist) => {
    if (persist) {
      localStorage.removeItem("clearSessionOnClose");
    } else {
      localStorage.setItem("clearSessionOnClose", "true");
    }
  };

  if (checkingLogin) {
    return null;
  }

  if (!autenticado) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center">
        <div className="text-center">
          <h1 className={`${michroma.className} text-3xl font-extrabold mb-4`}>Medify</h1>
          <p className="mb-6 text-sm text-gray-300">Para acceder al panel, visita Medify.</p>
          <Link href="/" className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">Ir a Medify</Link>
        </div>
      </div>
    );
  }

  // Si está autenticado, muestra el menú, la imagen y el contenido
  return (
    <div className="min-h-screen bg-white overflow-y-auto">
      {/* Header móvil */}
      <header className="lg:hidden sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="h-14 px-4 flex items-center justify-between">
          <button
            aria-label="Abrir menú"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-md border border-gray-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6h18M3 12h18M3 18h18"/>
            </svg>
          </button>
          <div className="flex flex-col items-center gap-0">
            <div className="flex items-center gap-2">
              <div className="relative w-50 h-50">
                <Image src="/medify.png" alt="Medify" fill sizes="200px" className="object-contain" />
              </div>
              <span className={`${michroma.className} text-base text-gray-900`}>Medify</span>
            </div>
            <span className={`${michroma.className} text-xs text-gray-500`} style={{ lineHeight: "1" }}>Clínica en la Nube</span>
          </div>
          <div className="w-9" />
        </div>
      </header>

      {/* Layout principal */}
      <div className="grid lg:grid-cols-5">
        {/* Sidebar desktop */}
        <aside className="hidden lg:block col-span-1 sticky top-0 h-screen overflow-y-auto bg-gradient-to-b from-slate-950 to-slate-900 text-white p-6 border-r border-white/10">
          <Sidebar />
        </aside>

        {/* Contenido */}
        <main className="col-span-4 bg-white text-black p-6 lg:p-8 min-h-screen lg:max-h-screen lg:overflow-y-auto">{children}</main>
      </div>

      {/* Drawer móvil */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        <aside className={`absolute left-0 top-0 h-full w-80 max-w-[85%] bg-gradient-to-b from-slate-950 to-slate-900 text-white p-6 border-r border-white/10 transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8">
                  <Image src="/medify.png" alt="Medify" fill sizes="32px" className="object-contain" />
                </div>
                <span className={`${michroma.className} text-lg`}>Medify</span>
              </div>
              <span className={`${michroma.className} text-xs text-white/80`} style={{ lineHeight: "1" }}>Clínica en la Nube</span>
            </div>
            <button
              aria-label="Cerrar menú"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-md border border-white/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div className="mt-4 overflow-y-auto h-[calc(100%-3rem)]">
            <Sidebar />
          </div>
        </aside>
      </div>

      {/* Modal de aviso de expiración de sesión */}
      {showExpirationWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-yellow-500 text-2xl">⚠️</div>
              <h3 className="text-lg font-bold text-gray-800">Sesión próxima a expirar</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Tu sesión expirará en menos de 10 minutos. ¿Deseas extender la sesión por 2 horas más?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
              >
                Cerrar sesión
              </button>
              <button
                onClick={extenderSesion}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Extender sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
