import { google } from "googleapis";
import path from "path";
import fs from "fs";
import { NextResponse } from "next/server";
import { pool } from "@/lib/mysql";
import nodemailer from "nodemailer";

const CREDENTIALS_PATH = path.join(process.cwd(), "src", "lib", "credentials.json");
const TOKEN_PATH = path.join(process.cwd(), "src", "lib", "token.json");

// Carga el token guardado
function loadSavedCredentialsIfExist() {
  try {
    if (!fs.existsSync(TOKEN_PATH)) {
      console.error("Token file not found at:", TOKEN_PATH);
      return null;
    }
    const content = fs.readFileSync(TOKEN_PATH, "utf8");
    return JSON.parse(content);
  } catch (err) {
    console.error("Error loading credentials:", err);
    return null;
  }
}

// Autenticación con Google
async function getAuth() {
  try {
    if (!fs.existsSync(CREDENTIALS_PATH)) {
      throw new Error(`Credentials file not found at: ${CREDENTIALS_PATH}`);
    }

    const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf8"));
    const { client_secret, client_id, redirect_uris } = credentials.installed;
    const oAuth2Client = new google.auth.OAuth2(
      client_id, 
      client_secret, 
      redirect_uris[0]
    );

    const token = loadSavedCredentialsIfExist();
    if (!token) {
      throw new Error("No token available. Please authenticate first.");
    }

    oAuth2Client.setCredentials(token);
    return oAuth2Client;
  } catch (error) {
    console.error("Authentication error:", error);
    throw error;
  }
}

// Validador simple de RUT chileno
function validarRut(rut) {
  return /^[0-9]+-[0-9kK]{1}$/.test(rut);
}

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Body recibido:", body);

    const { nombre, rut, telefono, email, fecha, hora } = body;

    // Validaciones
    if (!nombre || !rut || !telefono || !email || !fecha || !hora) {
      return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 });
    }
    if (!validarRut(rut)) {
      return NextResponse.json({ error: "RUT inválido" }, { status: 400 });
    }
    if (!email.includes("@")) {
      return NextResponse.json({ error: "Correo electrónico inválido" }, { status: 400 });
    }

    console.log("Antes de Google Calendar");
    // Google Calendar
    const auth = await getAuth();
    const calendar = google.calendar({ version: "v3", auth });

    const eventStart = new Date(`${fecha}T${hora}:00`);
    const eventEnd = new Date(eventStart.getTime() + 45 * 60 * 1000); // 45 minutos

    const event = {
      summary: "Cita con Dennis Beltrán (Psicóloga)",
      description: `Reserva hecha por ${nombre}\nRUT: ${rut}/ (${email})\nTeléfono: ${telefono}`,
      start: { 
        dateTime: eventStart.toISOString(), 
        timeZone: "America/Santiago" 
      },
      end: { 
        dateTime: eventEnd.toISOString(), 
        timeZone: "America/Santiago" 
      },
      attendees: [
        { email },
        { email: "dansepulveda95@gmail.com" }
      ],
      reminders: {
        useDefault: true
      }
    };

    const response = await calendar.events.insert({
      calendarId: "primary",
      resource: event,
      sendUpdates: "all"
    });

    console.log("Antes de guardar en MySQL");
    // GUARDAR EN MYSQL
    await pool.query(
      `INSERT INTO \`pacientes_reservas\` (\`nombre\`, \`rut\`, \`telefono\`, \`email\`, \`fecha\`, \`hora\`, \`event_id\`, \`created_at\`)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [nombre, rut, telefono, email, fecha, hora, response.data.id]
    );

    // ENVIAR CORREO DE CONFIRMACIÓN
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Medify Agenda" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Confirmación de reserva de hora",
      html: `
        <h2>¡Hola, ${nombre}!</h2>
        <p>Tu hora ha sido reservada exitosamente.</p>
        <ul>
          <li><b>Fecha:</b> ${fecha}</li>
          <li><b>Hora:</b> ${hora}</li>
        </ul>
        <p>Te esperamos. Si tienes dudas, responde este correo.</p>
        <br>
        <small>Medify Agenda</small>
      `,
    });

    return NextResponse.json({ 
      message: "Reserva creada exitosamente y correo enviado",
      eventId: response.data.id
    });

  } catch (error) {
    console.error("Error en reserva:", error);
    return NextResponse.json({ 
      error: "Error al crear la reserva. Intenta nuevamente o contacta soporte.",
      details: error.message 
    }, { 
      status: 500 
    });
  }
}





