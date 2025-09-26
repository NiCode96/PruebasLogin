// src/app/layout.js (o layout.tsx)

import { Lexend } from "next/font/google";
import { Sour_Gummy } from "next/font/google";
import NavBar from "@/componentes/NavBar";
import Link from "next/link";

const lexend = Lexend({
  weight: "400",
  subsets: ["latin"],
});

const sourGummy = Sour_Gummy({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

async function cargarTitulos() {
  const res = await fetch("http://localhost:3001/titulo");
  const dataTitulos = await res.json();
  return dataTitulos;
}

export default async function Portada() {
  const titulos = await cargarTitulos();

  const tituloPrincipal = titulos.find((item) => item.id_titulo === 1);
  const subtitulo = titulos.find((item) => item.id_titulo === 2);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-rose-100 via-pink-50 to-white flex flex-col">
      <NavBar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <section className="bg-white/90 rounded-3xl shadow-2xl border border-rose-200 max-w-2xl w-full mx-auto p-10 flex flex-col items-center relative overflow-hidden">
          {/* Detalle decorativo */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-rose-200 opacity-30 rounded-full blur-2xl z-0"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-200 opacity-20 rounded-full blur-2xl z-0"></div>

          {/* Logo o imagen de confianza */}
          <img
            src="/medify.png"
            alt="Logo Medify"
            className="w-28 h-28 mb-6 rounded-full shadow-lg border-4 border-white object-cover z-10"
          />

          {/* Título principal */}
          {tituloPrincipal && (
            <h1 className={`${lexend.className} text-4xl md:text-5xl text-rose-600 font-bold mb-2 text-center z-10`}>
              {tituloPrincipal.titulo}
            </h1>
          )}

          {/* Subtítulo */}
          {subtitulo && (
            <h2 className={`${sourGummy.className} text-xl md:text-2xl text-pink-700 mb-6 text-center z-10`}>
              {subtitulo.titulo}
            </h2>
          )}

          {/* Mensaje de bienvenida y confianza */}
          <p className="text-base md:text-lg text-gray-700 mb-8 text-center z-10">
            Bienvenida a un espacio seguro y confidencial, pensado para acompañarte en cada etapa de tu vida. <br />
            <span className="text-rose-500 font-semibold">Tu bienestar emocional es nuestra prioridad.</span>
          </p>

          {/* Botón Agendar */}
          <Link href="/AgendaProceso">
            <button
              className="
                bg-rose-500 
                hover:bg-rose-600 
                active:scale-95
                text-white font-bold py-4 px-10 rounded-2xl text-xl shadow-lg
                transition-all duration-200 z-10
                hover:shadow-2xl
                focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2
                transform
                hover:scale-105
              "
            >
              Agendar mi Hora
            </button>
          </Link>
        </section>
      </main>
    </div>
  );
}

