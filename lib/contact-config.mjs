/** Only a public HTTPS form endpoint belongs in a static website, never a secret or recipient address. */
export function normalizeFormEndpoint(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || value.includes("@")) return undefined;
    return url.href;
  } catch { return undefined; }
}
