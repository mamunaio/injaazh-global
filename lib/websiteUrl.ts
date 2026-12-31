// Accept a bare domain, or an HTTP(S) URL without embedded credentials.
export function websiteUrl(input: string): string | null {
  const value = input.trim();
  if (!value || value.length > 2048 || /[\s\\]/.test(value)) return null;
  const candidate = /^https?:\/\//i.test(value) ? value : 'https://' + value;
  if (/^https?:\/\/[/?#]/i.test(candidate)) return null;
  try {
    const url = new URL(candidate);
    if (url.username || url.password) return null;
    const labels = url.hostname.split(".");
    if (labels.length < 2 || labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))) return null;
    if (!/^[a-z]{2,}$|^xn--[a-z0-9-]+$/i.test(labels[labels.length - 1])) return null;
    return url.href;
  } catch {
    return null;
  }
}

// A review request can contain a link on its own or a link in a short note.
export function containsWebsite(note: string) {
  return note.split(/\s+/).some(word =>
    websiteUrl(word.replace(/^[(<"']+|[)>,.!?"';]+$/g, "")) !== null
  );
}
