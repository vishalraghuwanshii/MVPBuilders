export async function onRequestGet() {
  return new Response(
    JSON.stringify({
      ok: true,
      service: 'mvp-builders-prototype',
      timestamp: new Date().toISOString(),
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}
