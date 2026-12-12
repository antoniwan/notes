/**
 * Mark links that leave Notes so CSS can add a small ↗ after them.
 * Rehype runs after remark-rehype, so Markdown links are already `<a>` elements.
 * Raw HTML in a post (embeds, tweets) stays untouched.
 */

export const EXTERNAL_LINK_CLASS = 'link-external';
export const NOTES_HOST = 'notes.antoniwan.online';

function classList(value) {
  if (Array.isArray(value)) return value.map(String);
  return String(value ?? '')
    .split(/\s+/)
    .filter(Boolean);
}

/** True for an absolute http(s) URL on any host other than Notes. */
export function isExternalHref(href) {
  if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return false;
  try {
    return new URL(href).hostname.toLowerCase() !== NOTES_HOST;
  } catch {
    return false;
  }
}

function wrapsOnlyAnImage(node) {
  const children = (node.children ?? []).filter(
    (child) => !(child.type === 'text' && !child.value.trim()),
  );
  return children.length > 0 && children.every((child) => child.tagName === 'img');
}

/**
 * Notes serves every page without a trailing slash and 308s the slashed form.
 * Return the slashless href for a Notes link that ends in `/`, else null.
 */
export function canonicalNotesHref(href) {
  if (typeof href !== 'string') return null;
  const isRootRelative = href.startsWith('/') && !href.startsWith('//');
  let url;
  try {
    url = new URL(href, `https://${NOTES_HOST}`);
  } catch {
    return null;
  }
  if (!isRootRelative && (!/^https?:\/\//i.test(href) || url.hostname.toLowerCase() !== NOTES_HOST))
    return null;
  if (url.pathname === '/' || !url.pathname.endsWith('/')) return null;
  const path = url.pathname.replace(/\/+$/, '');
  const rest = `${url.search}${url.hash}`;
  return isRootRelative ? `${path}${rest}` : `${url.origin}${path}${rest}`;
}

function markExternalLinks(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'element' && node.tagName === 'a') {
    const fixed = canonicalNotesHref(node.properties?.href);
    if (fixed) node.properties.href = fixed;
  }
  if (
    node.type === 'element' &&
    node.tagName === 'a' &&
    isExternalHref(node.properties?.href) &&
    !wrapsOnlyAnImage(node)
  ) {
    const classes = classList(node.properties.className);
    if (!classes.includes(EXTERNAL_LINK_CLASS)) {
      node.properties.className = [...classes, EXTERNAL_LINK_CLASS];
    }
  }
  if (Array.isArray(node.children)) node.children.forEach(markExternalLinks);
}

/**
 * Rehype: add `link-external` to every link whose host is not Notes, and drop the
 * trailing slash from Notes links so they point at the canonical URL, not a redirect.
 */
export function rehypeExternalLinks() {
  return (tree) => markExternalLinks(tree);
}
