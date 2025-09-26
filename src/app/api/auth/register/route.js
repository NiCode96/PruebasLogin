import { pool } from "@/lib/mysql";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req) {
  // --- Protección con JWT ---
  const authHeader = req.headers.get("authorization");
  if (!authHeader) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Aquí puedes usar decoded.rol, decoded.id, etc. para lógica de permisos
    // Por ejemplo, solo permitir si decoded.rol === "admin"
    if (decoded.rol !== "admin") {
      return NextResponse.json({ error: "Solo administradores pueden registrar usuarios" }, { status: 403 });
    }
  } catch (err) {
    return NextResponse.json({ error: "Token inválido" }, { status: 401 });
  }

  // --- Lógica de registro de usuario aquí ---
  try {
    const { nombre, apellido, correo, contraseña } = await req.json();

    if (!nombre || !apellido || !correo || !contraseña) {
      return NextResponse.json({ error: "Todos los campos son obligatorios" }, { status: 400 });
    }

    // Verifica si el usuario ya existe
    const [rows] = await pool.query(
      "SELECT * FROM `Usuarios` WHERE `correo` = ?",
      [correo]
    );
    if (rows.length) {
      return NextResponse.json({ error: "El correo ya está registrado" }, { status: 409 });
    }

    // Hashea la contraseña
    const hash = await bcrypt.hash(contraseña, 10);

    // Inserta el nuevo usuario
    await pool.query(
      "INSERT INTO `Usuarios` (`nombre`, `apellido`, `correo`, `contraseña`) VALUES (?, ?, ?, ?)",
      [nombre, apellido, correo, hash]
    );

    return NextResponse.json({ message: "Usuario registrado exitosamente" });
  } catch (error) {
    return NextResponse.json({ error: "Error al registrar usuario", details: error.message }, { status: 500 });
  }
}