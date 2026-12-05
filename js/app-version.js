/** App version from the build / version.json, never a hardcoded string in the UI. */
export function appVersion() {
  const inline = globalThis.__APP_VERSION__;
  if (inline) return String(inline);
  const doc = globalThis.__INLINE_DATA__?.appVersion;
  if (doc && typeof doc === 'object') return String(doc.version || '');
  if (doc) return String(doc);
  return '';
}

export function versionBadgeHtml() {
  const v = appVersion();
  if (!v) return '';
  return `<span class="app-version muted" data-testid="app-version" dir="ltr">${v}</span>`;
}
