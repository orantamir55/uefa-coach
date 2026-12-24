import { collectPrincipleIds } from './ids.js';
import { setTaxonomyData } from './taxonomy.js';
import { setPartTags } from './part-fit.js';
export { collectPrincipleIds };
/** Resolve data URLs relative to app root. Prefers ingested UEFA copies under data/. */
export async function loadJson(path) {
  if (globalThis.__INLINE_DATA__) {
    const key = inlineKeyFromPath(path);
    if (key && globalThis.__INLINE_DATA__[key] != null) return globalThis.__INLINE_DATA__[key];
  }
  // First visit: the service worker takes control and reloads the page once; that reload can abort a
  // large in-flight data fetch (drills.json passed 23.5 MB with B24), and the body read then rejects
  // with TypeError: Failed to fetch. Retry a few times; HTTP errors are not retried.
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 250 * attempt));
    let res;
    try {
      res = await fetch(path);
    } catch (err) {
      lastErr = err;
      continue;
    }
    if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
    try {
      return await res.json();
    } catch (err) {
      if (!(err instanceof TypeError)) throw err;
      lastErr = err;
    }
  }
  throw lastErr;
}

function inlineKeyFromPath(path) {
  const name = String(path).split('/').pop();
  const map = {
    'config.json': 'config',
    'drills.json': 'drills',
    'session-formats.json': 'formats',
    'game-principles.json': 'principles',
    'age-categories.json': 'ages',
    'rules-config.json': 'rules',
    'vocabulary.json': 'vocabulary',
    'defaults.json': 'defaults',
    'parser-lexicon.json': 'lexicon',
    'id-catalog.json': 'catalog',
    'session-templates.json': 'templates',
    'ifa-age-groups.json': 'ifaAgeGroups',
    'taxonomy-index.json': 'taxonomyIndex',
    'taxonomy-tags.json': 'taxonomyTags',
    'diagram-phases.json': 'diagramPhases',
    'diagram-coord-overrides.json': 'diagramCoordOverrides',
    'drill-part-tags.json': 'partTags',
  };
  return map[name];
}

export async function loadAllData(base = '.') {
  if (globalThis.__INLINE_DATA__) {
    const d = globalThis.__INLINE_DATA__;
    const ages = d.ages && d.ifaAgeGroups ? { ...d.ages, ifaAgeGroups: d.ifaAgeGroups } : d.ages;
    if (d.taxonomyIndex || d.taxonomyTags) setTaxonomyData(d.taxonomyIndex, d.taxonomyTags);
    if (d.partTags) setPartTags(d.partTags);
    return {
      config: d.config || {},
      drills: d.drills,
      formats: d.formats,
      principles: d.principles,
      ages,
      rules: d.rules,
      vocabulary: d.vocabulary,
      defaults: d.defaults,
      lexicon: d.lexicon || {},
      catalog: d.catalog || null,
      templates: d.templates || { templates: [] },
      ifaAgeGroups: d.ifaAgeGroups || null,
      taxonomyIndex: d.taxonomyIndex || null,
      taxonomyTags: d.taxonomyTags || null,
      diagramPhases: d.diagramPhases || null,
      diagramCoordOverrides: d.diagramCoordOverrides || null,
      partTags: d.partTags || null,
    };
  }
  const root = base.replace(/\/$/, '');
  // Load in small waves: python's http.server backlog is 5, so a 17-wide
  // Promise.all can drop connections (Failed to fetch) on index.html.
  const load = (path, fallback) => (fallback !== undefined
    ? loadJson(`${root}${path}`).catch(() => fallback)
    : loadJson(`${root}${path}`));
  const wave = (rows) => Promise.all(rows.map((r) => load(...r)));
  const [config, drills, formats, principles, ages, rules] = await wave([
    ['/data/config.json', {}],
    ['/data/drills.json'],
    ['/data/session-formats.json'],
    ['/data/game-principles.json'],
    ['/data/age-categories.json'],
    ['/data/rules-config.json'],
  ]);
  const [vocabulary, defaults, lexicon, catalog, templates, ifaAgeGroups] = await wave([
    ['/data/vocabulary.json'],
    ['/data/defaults.json'],
    ['/data/parser-lexicon.json', {}],
    ['/data/id-catalog.json', null],
    ['/data/session-templates.json', { templates: [] }],
    ['/data/ifa-age-groups.json', null],
  ]);
  const [taxonomyIndex, taxonomyTags, diagramPhases, diagramCoordOverrides, partTags] = await wave([
    ['/data/taxonomy-index.json', null],
    ['/data/taxonomy-tags.json', null],
    ['/data/diagram-phases.json', null],
    ['/data/diagram-coord-overrides.json', null],
    ['/data/drill-part-tags.json', null],
  ]);
  if (ages && ifaAgeGroups) ages.ifaAgeGroups = ifaAgeGroups;
  if (taxonomyIndex || taxonomyTags) setTaxonomyData(taxonomyIndex, taxonomyTags);
  if (partTags) setPartTags(partTags);
  return { config, drills, formats, principles, ages, rules, vocabulary, defaults, lexicon, catalog, templates, ifaAgeGroups, taxonomyIndex, taxonomyTags, diagramPhases, diagramCoordOverrides, partTags };
}
