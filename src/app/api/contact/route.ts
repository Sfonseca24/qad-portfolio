import { NextResponse } from "next/server";

/**
 * Recibe el formulario de contacto y lo reenvía a tu automatización.
 *
 * Para conectarlo a n8n: crea un flujo con un nodo Webhook (método POST), copia su URL de producción
 * y agrégala en Vercel → Settings → Environment Variables como CONTACT_WEBHOOK_URL.
 * Mientras no exista esa variable, el formulario muestra el error con tu correo como alternativa.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Bots: si el campo oculto viene lleno, fingimos éxito y no enviamos nada
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const payload = {
    name: str(body.name, 120),
    email: str(body.email, 200),
    type: str(body.type, 30),
    message: str(body.message, 5000),
    sentAt: new Date().toISOString(),
    source: "portfolio",
  };

  if (!payload.name || !payload.email || !payload.message) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
