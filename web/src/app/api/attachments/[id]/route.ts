const API_URL = process.env.APP_API_PROXY || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const download = new URL(request.url).searchParams.get('download') === '1' ? '?download=1' : '';
  const upstream = await fetch(`${API_URL}/apis/v1/attachments/${encodeURIComponent(id)}/file${download}`, {
    headers: { cookie: request.headers.get('cookie') ?? '' },
    cache: 'no-store',
  });
  if (!upstream.ok || !upstream.body) return new Response(null, { status: upstream.status });
  const headers = new Headers({ 'cache-control': 'private, max-age=300', 'x-content-type-options': 'nosniff' });
  for (const h of ['content-type', 'content-length', 'content-disposition', 'content-security-policy']) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  return new Response(upstream.body, { headers });
}
