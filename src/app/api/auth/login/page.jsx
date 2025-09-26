"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contraseña }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token); // Guarda el JWT
        // Redirige al dashboard
        router.push("/dashboard");
      } else {
        setError(data.error || "Error desconocido");
      }
    } catch (err) {
      setError("Error de conexión");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-rose-100 via-pink-50 to-white">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm space-y-4"
      >
        <h2 className="text-2xl font-bold text-rose-600 text-center mb-4">Iniciar sesión</h2>
        {error && <div className="text-red-600 text-center">{error}</div>}
        <div>
          <label className="block text-sm font-medium text-rose-700 mb-1">Correo</label>
          <input
            type="email"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            className="block w-full rounded-md border-rose-200 focus:border-rose-400 focus:ring-rose-400 shadow-sm"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-rose-700 mb-1">Contraseña</label>
          <input
            type="password"
            value={contraseña}
            onChange={e => setContraseña(e.target.value)}
            className="block w-full rounded-md border-rose-200 focus:border-rose-400 focus:ring-rose-400 shadow-sm"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 text-white font-bold text-lg shadow-lg hover:from-rose-500 hover:to-pink-500 transition-all duration-200 active:scale-95"
        >
          Ingresar
        </button>
      </form>
    </div>
  );
}