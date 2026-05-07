/**
 * Adds the CloudFront proxy prefix to internal URLs
 *
 * CloudFront strips /proxy/3000/ before forwarding to Next.js,
 * so client-side navigation needs the full path while server routes don't.
 */
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/proxy/3000';

  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${basePath}${normalizedPath}`;
}
