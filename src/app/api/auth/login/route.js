import { pool } from "@/lib/mysql";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    const { correo, contraseña } = await req.json();
    const [rows] = await pool.query(
      "SELECT * FROM `Usuarios` WHERE `correo` = ?",
      [correo]
    );
    if (!rows.length) {
      return NextResponse.json({ error: "Usuario o contraseña incorrectos" }, { status: 401 });
    }
    const usuario = rows[0];
    const match = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!match) {
      return NextResponse.json({ error: "Usuario o contraseña incorrectos" }, { status: 401 });
    }
    const token = jwt.sign(
      {
        id: usuario.id_Usuarios,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    return NextResponse.json({
      message: "Login exitoso",
      usuario: {
        id: usuario.id_Usuarios,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol // <--- esto es clave
      },
      token
    });
  } catch (error) {
    return NextResponse.json({ error: "Error en login", details: error.message }, { status: 500 });
  }
}