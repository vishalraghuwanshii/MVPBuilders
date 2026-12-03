import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, email, zip, serviceType, scopeNotes } = body || {};
    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone number are required.' }, { status: 400 });
    }
    return NextResponse.json(
      {
        ok: true,
        reference: `MVP-${Date.now().toString().slice(-6)}`,
        received: { name, phone, email, zip, serviceType, scopeNotes },
        message: 'Request received. An MVP Builders project specialist will reach out shortly.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }
}
