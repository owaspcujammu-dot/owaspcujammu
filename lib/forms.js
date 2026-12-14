/**
 * Google Forms show their compact, embeddable layout when the link carries
 * `embedded=true`. Takes the link from lib/site.js and returns the one to put
 * in an <iframe>; anything that is not a full Google Forms link is returned
 * unchanged.
 */
export function formEmbedUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'docs.google.com' && parsed.pathname.includes('/forms/')) {
      parsed.searchParams.set('embedded', 'true');
      return parsed.toString();
    }
  } catch {
    /* not a full URL - use it as given */
  }
  return url;
}
