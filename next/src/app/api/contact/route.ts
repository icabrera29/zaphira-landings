import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// The RESEND_API_KEY must be defined in .env.local

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await req.json();
    const { name, email, message, subject } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Nombre y email son obligatorios.' }, { status: 400 });
    }

    // Default contact email or dynamic from environment
    const toEmail = process.env.CONTACT_EMAIL || 'hola@zaphirabebes.com';

    const data = await resend.emails.send({
      from: 'Zaphira Landing <info@zaphirabebes.com>', // Replace with verified domain in production
      to: [toEmail],
      replyTo: email,
      subject: subject || 'Nueva consulta desde Landing Zaphira',
      text: `Has recibido un nuevo mensaje desde la Landing Page:\n\nNombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`,
    });

    if (data.error) {
       console.error('Resend API Error details:', data.error);
       return NextResponse.json({ error: data.error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: 'Error del servidor al enviar el correo.' }, { status: 500 });
  }
}
