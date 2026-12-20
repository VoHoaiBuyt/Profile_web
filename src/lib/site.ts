function normalizeUrl(raw: string, assumeHttps = false): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (assumeHttps && !/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function getSiteUrl(): string {
  const customUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (customUrl) {
    const normalized = normalizeUrl(customUrl);
    if (normalized) return normalized;
  }

  const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (productionUrl) {
    const normalized = normalizeUrl(productionUrl, true);
    if (normalized) return normalized;
  }

  const previewUrl = process.env.VERCEL_URL;
  if (previewUrl) {
    const normalized = normalizeUrl(previewUrl, true);
    if (normalized) return normalized;
  }

  return 'http://localhost:3000';
}
