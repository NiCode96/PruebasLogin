// frontend/src/app/api/agenda/reservas/route.js
import { NextResponse } from "next/server";

// ⚠️ Por ahora simulamos reservas
const mockReservations = {
  "2025-09-23": [480, 510], // 08:00 y 08:30
  "2025-09-24": [600, 630], // 10:00 y 10:30
};

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const date = url.searchParams.get("date"); // "YYYY-MM-DD"
    const professionalId = url.searchParams.get("professionalId"); // actualmente no filtramos por profesional

    if (!date || !professionalId) {
      return NextResponse.json(
        { message: "Faltan parámetros date o professionalId" },
        { status: 400 }
      );
    }

    // Traemos reservas simuladas
    const items = mockReservations[date] || [];

    // Formato esperado por tu frontend
    const response = { items: items.map((startMinutes) => ({ startMinutes })) };

    return NextResponse.json(response);
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { message: "Error obteniendo reservas" },
      { status: 500 }
    );
  }
}
