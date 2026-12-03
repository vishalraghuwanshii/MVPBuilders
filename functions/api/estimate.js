export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { name, phone, email, zip, serviceType, scopeNotes } = body || {};
    if (!name || !phone) {
      return new Response(
        JSON.stringify({ error: 'Name and phone number are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    return new Response(
      JSON.stringify({
        ok: true,
        reference: `MVP-${Date.now().toString().slice(-6)}`,
        received: { name, phone, email, zip, serviceType, scopeNotes },
        message: 'Request received. An MVP Builders project specialist will reach out shortly.',
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON request body.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
