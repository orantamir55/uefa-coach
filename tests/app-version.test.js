import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { appVersion, versionBadgeHtml } from '../js/app-version.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

describe('app version in the header', () => {
  it('comes from the build / version file and appears in every screen header (HE and EN)', () => {
    const fromFile = JSON.parse(readFileSync(join(root, 'data/app-version.json'), 'utf8')).version;
    assert.match(fromFile, /^v\d+\.\d+$/);
    const appSrc = readFileSync(join(root, 'js/app.js'), 'utf8');
    assert.equal((appSrc.match(/versionBadgeHtml\(\)/g) || []).length, 3, 'home, plan, and field topbars');
    assert.equal((appSrc.match(/data-testid="app-version"/g) || []).length, 0, 'the badge HTML is not hardcoded in app.js');
    const prev = globalThis.__APP_VERSION__;
    try {
      globalThis.__APP_VERSION__ = fromFile;
      assert.equal(appVersion(), fromFile);
      const html = versionBadgeHtml();
      assert.match(html, /data-testid="app-version"/);
      assert.match(html, new RegExp(fromFile.replace('.', '\\.')));
      assert.match(html, /dir="ltr"/);
    } finally {
      globalThis.__APP_VERSION__ = prev;
    }
  });
});
