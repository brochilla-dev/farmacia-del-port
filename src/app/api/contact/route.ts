import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  contact?: string;
  topic?: string;
  message?: string;
  privacyAccepted?: boolean;
  website?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Formato de solicitud no válido." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam: si viene relleno, simulamos éxito sin enviar correo
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Mensaje recibido correctamente.",
    });
  }

  const name = body.name?.trim() ?? "";
  const contact = body.contact?.trim() ?? "";
  const topic = body.topic?.trim() || "Consulta general";
  const message = body.message?.trim() ?? "";
  const privacyAccepted = Boolean(body.privacyAccepted);

  if (!name || !contact || !message) {
    return NextResponse.json(
      { ok: false, error: "Por favor, completa todos los campos obligatorios." },
      { status: 400 }
    );
  }

  if (!privacyAccepted) {
    return NextResponse.json(
      {
        ok: false,
        error: "Debes aceptar la Política de Privacidad para enviar el mensaje.",
      },
      { status: 400 }
    );
  }

  if (name.length > 120 || contact.length > 120 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Alguno de los campos supera la longitud permitida." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.PHARMACY_CONTACT_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Farmacia Del Port <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[Contacto - modo local sin RESEND_API_KEY]", {
        name,
        contact,
        topic,
        message,
      });
      return NextResponse.json({
        ok: true,
        message:
          "Modo prueba local: formulario validado correctamente. Configura RESEND_API_KEY y PHARMACY_CONTACT_EMAIL para recibir los correos reales.",
      });
    }

    return NextResponse.json(
      {
        ok: false,
        error:
          "El envío por correo aún no está configurado en el servidor. Llámanos por teléfono mientras lo activamos.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    subject: `[Web Farmacia Del Port] ${topic} - ${name}`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #142423;">
        <h2 style="color: #0f766e;">Nuevo mensaje desde la web de Farmacia Del Port</h2>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Contacto (email/teléfono):</strong> ${escapeHtml(contact)}</p>
        <p><strong>Motivo:</strong> ${escapeHtml(topic)}</p>
        <hr style="border: none; border-top: 1px solid #dce7e5; margin: 16px 0;" />
        <p><strong>Mensaje:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `,
  });

  if (error) {
    console.error("Error enviando email con Resend:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "No se pudo enviar el correo en este momento. Por favor, inténtalo de nuevo o llámanos.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "¡Mensaje enviado correctamente! El equipo de Farmacia Del Port te responderá lo antes posible.",
  });
}
