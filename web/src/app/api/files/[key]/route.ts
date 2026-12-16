const API_URL = process.env.APP_API_PROXY || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function GET(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;

  const upstream = await fetch(`${API_URL}/apis/v1/uploads/${encodeURIComponent(key)}`, {
    headers: { cookie: request.headers.get('cookie') ?? '' },
    cache: 'no-store',
  });

  if (!upstream.ok || !upstream.body) {
    return new Response(null, { status: upstream.status });
  }

  return new Response(upstream.body, {
    headers: {
      'content-type': upstream.headers.get('content-type') ?? 'application/octet-stream',
      'cache-control': 'private, max-age=300',
    },
  });
}
