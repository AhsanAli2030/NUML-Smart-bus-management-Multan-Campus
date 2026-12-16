import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

function findWorkspaceRoot(from: string): string {
  let dir = from;
  for (;;) {
    const pkg = path.join(dir, 'package.json');
    if (existsSync(pkg) && JSON.parse(readFileSync(pkg, 'utf8')).workspaces) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return from;
    dir = parent;
  }
}

const workspaceRoot = findWorkspaceRoot(path.dirname(fileURLToPath(import.meta.url)));

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return process.env.APP_API_PROXY ? [{ source: '/apis/:path*', destination: `${process.env.APP_API_PROXY}/apis/:path*` }] : [];
  },
  turbopack: {
    root: workspaceRoot,
  },
  allowedDevOrigins: (process.env.DEV_ALLOWED_ORIGINS ?? '').split(',').map((h) => h.trim()).filter(Boolean),
  async headers() {
    return [
      { source: '/media/:path*', headers: [{ key: 'Content-Security-Policy', value: 'sandbox' }] },
      ...(process.env.STUDIO_FRAMED ? [{ source: '/:path*', headers: [{ key: 'Cross-Origin-Embedder-Policy', value: 'credentialless' }, { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' }] }] : []),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
