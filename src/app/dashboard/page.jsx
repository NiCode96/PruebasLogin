"use client";
import { Michroma } from "next/font/google";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
});

export default function DashboardHome() {
  const router = useRouter();

  useEffect(() => {
    const usuario = localStorage.getItem("usuario");
    if (!usuario) {
      router.push("/login");
    }
  }, [router]);

  return (
    <div>
      <div className="bg-[url('/medify.png')] bg-cover bg-center h-screen w-full flex flex-col items-center justify-center ">
        <h1 className={`${michroma.className} flex justify-items-center text-base md:text-9xl font-black tracking-wide text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] mt-8`}>
          Medify
        </h1>
        <h2 className={`${michroma.className} text-2xl font-black tracking-wide text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]`}>
          Clinica en la Nube
        </h2>
      </div>
      <Link href={"/"}>
        <div className="
          p-2 w-60 flex justify-center
          text-blue-950 font-bold text-2xl
          border-2 border-blue-900 rounded-2xl
          bg-white hover:bg-sky-50
          hover:translate-x-3 transition-transform ease-in-out
        ">
          <h1>Ir a Pagina Web</h1>
        </div>
      </Link>
      <button
        onClick={() => {
          localStorage.removeItem("usuario");
          localStorage.removeItem("token");
          router.push("/login");
        }}
        className="mt-4 px-4 py-2 rounded-md bg-rose-600 text-white font-bold hover:bg-rose-700 transition"
      >
        Cerrar sesión
      </button>
    </div>
  );
}