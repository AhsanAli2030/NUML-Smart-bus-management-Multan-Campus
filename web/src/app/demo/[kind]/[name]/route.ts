import { demoMediaResponse } from '@/appkit/demo-media';

export async function GET(req: Request, { params }: { params: Promise<{ kind: string; name: string }> }) {
  const { kind, name } = await params;
  return demoMediaResponse(kind, name, req.headers.get('range'));
}
