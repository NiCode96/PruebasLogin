"use client";
import { useState } from "react";

export default function RegistrarUsuario() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");
    const token = localStorage.getItem("token");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ nombre, apellido, correo, contraseña }),
    });
    const data = await res.json();
    if (res.ok) {
      setMensaje("Usuario registrado exitosamente");
      setNombre("");
      setApellido("");
      setCorreo("");
      setContraseña("");
    } else {
      setError(data.error || "Error al registrar usuario");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Registrar nuevo usuario</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />
        <input
          type="text"
          placeholder="Apellido"
          value={apellido}
          onChange={e => setApellido(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={e => setCorreo(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={e => setContraseña(e.target.value)}
          className="w-full border rounded px-3 py-2"
          required
        />
        <button className="w-full bg-rose-600 text-white py-2 rounded font-bold">Registrar</button>
      </form>
      {mensaje && <div className="text-green-600 mt-2">{mensaje}</div>}
      {error && <div className="text-red-600 mt-2">{error}</div>}
    </div>
  );
}