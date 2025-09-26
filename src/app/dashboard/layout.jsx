"use client";
import { useState, useEffect } from "react";
import { Michroma } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/navigation";

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
});

export default function DashboardLayout({ children }) {
  const [autenticado, setAutenticado] = useState(false);
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [usuarioAutenticado, setUsuarioAutenticado] = useState("");
  const [rol, setRol] = useState("");
  const [open, setOpen] = useState(false);
  const [checkingLogin, setCheckingLogin] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const usuarioStr = localStorage.getItem("usuario");
    if (usuarioStr && usuarioStr !== "undefined") {
      try {
        const userObj = JSON.parse(usuarioStr);
        setAutenticado(true);
        setUsuarioAutenticado(userObj.nombre || userObj.correo);
        setRol(userObj.rol || "");
      } catch {
        setAutenticado(false);
        setUsuarioAutenticado("");
        setRol("");
      }
    }
    setCheckingLogin(false);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contraseña: clave }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Usuario o clave incorrectos");
        return;
      }
      setAutenticado(true);
      setUsuarioAutenticado(data.usuario.nombre || data.usuario.correo);
      setRol(data.usuario.rol || "");
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      localStorage.setItem("token", data.token);
    } catch (err) {
      setError("Error de conexión");
    }
  };

  const handleLogout = () => {
    setAutenticado(false);
    setCorreo("");
    setClave("");
    setUsuarioAutenticado("");
    setRol("");
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
    router.push("/dashboard");
  };

  if (checkingLogin) {
    return null;
  }

  if (!autenticado) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="max-w-xs mx-auto p-6 border rounded-md bg-white">
          <h2 className="text-lg font-bold mb-4">Acceso al Dashboard</h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="border rounded-md px-3 py-2"
              required
            />
            <input
              type="password"
              placeholder="Clave"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              className="border rounded-md px-3 py-2"
              required
            />
            <button type="submit" className="bg-rose-600 text-white rounded-md px-3 py-2">
              Ingresar
            </button>
            {error && <div className="text-red-600 text-sm">{error}</div>}
          </form>
        </div>
      </div>
    );
  }

  // Si está autenticado, muestra el menú, la imagen y el contenido
  return (
    <div className="min-h-screen grid grid-cols-5">
      {/* Menú lateral persistente */}
      <aside className="col-span-1 bg-gray-900 text-white p-6">
        <div className="bg-[url('/medify.png')] bg-cover bg-center h-32 w-full flex flex-col items-center justify-start">
          <h1 className={`${michroma.className} text-base md:text-5xl font-black tracking-wide text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mt-8`}>
            Medify
          </h1>
          <h2 className={`${michroma.className} text-sm font-black tracking-wide text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]`}>
            Clinica en la Nube
          </h2>
        </div>
        <br />
        <nav>
          <ul className="flex flex-col gap-2">
            <li>
              <Link className="block font-bold w-full rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/Calendario">
                Modulo Agenda
              </Link>
            </li>
            <li>
              <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/GestionPaciente">
                Ingreso de Pacientes
              </Link>
            </li>
            <li>
              <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/FichaClinica">
                Ficha Clinica
              </Link>
            </li>
            <li>
              <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/Facturaciones">
                Facturaciones
              </Link>
            </li>
            <li>
              <button className="font-bold block w-full text-left rounded px-4 py-3 hover:bg-white hover:text-black transition" onClick={() => setOpen(!open)} type="button">
                Ajustes Pagina Web
              </button>
              {open && (
                <ul className="ml-6 flex flex-col gap-2 mt-1">
                  <li>
                    <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/GestionImagenes">
                      Banco de Imágenes
                    </Link>
                  </li>
                  <li>
                    <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/Publicaciones">
                      Publicaciones
                    </Link>
                  </li>
                  <li>
                    <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/EdicionTextos">
                      Edición de Pagina Principal
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            {/* Solo admin ve esta opción */}
            {rol === "admin" && (
              <li>
                <Link className="font-bold block rounded px-4 py-3 hover:bg-white hover:text-black transition" href="/dashboard/registrarUsuario">
                  Registrar Usuario
                </Link>
              </li>
            )}
          </ul>
        </nav>
        <button
          onClick={handleLogout}
          className="mt-8 bg-white text-gray-900 px-4 py-2 rounded hover:bg-gray-200 font-bold w-full"
        >
          Cerrar sesión
        </button>
        <div className="mt-4 text-xs text-gray-300">
          Usuario: {usuarioAutenticado}
        </div>
      </aside>
      {/* Contenido dinámico */}
      <main className="col-span-4 bg-white text-black p-8">{children}</main>
    </div>
  );
}
