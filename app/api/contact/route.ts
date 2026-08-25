import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(20).max(1000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: result.error.flatten() },
        { status: 400 },
      );
    }

    const { name, email, message } = result.data;

    // TODO: Integrate with Resend / Nodemailer
    // Example with Resend:
    // await resend.emails.send({
    //   from: 'portfolio@yourdomain.com',
    //   to: process.env.CONTACT_EMAIL!,
    //   subject: `New message from ${name}`,
    //   html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`,
    // });

    // Placeholder: log to console
    console.log('Contact form submission:', { name, email, message: message.slice(0, 50) + '...' });

    return NextResponse.json(
      { success: true, message: 'Message received. I will respond soon!' },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
