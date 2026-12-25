// GET /api/open?ids=key,key  →  is each home's NoBroker listing still open right now?
// Only homes in _homes.json (the ones on the site) can be asked about. A home whose page can't be read comes back as null,
// never as closed: NoBroker answers 200 even for listings that don't exist, so only the listing's own record counts.
const HOMES = require('./_homes.json');
const FRESH_MS = 15 * 60 * 1000, MAX_IDS = 12, AT_ONCE = 4;
const memo = new Map();   // key → { t, r }, kept while this instance is warm

const ist = ms => new Date(ms + 5.5 * 3600 * 1000).toISOString();

// The JSON object that starts at html[start], or null
function objectAt(html, start) {
  let depth = 0, inString = false;
  for (let i = start; i < html.length; i++) {
    const c = html[i];
    if (inString) { if (c === '\\') i++; else if (c === '"') inString = false; }
    else if (c === '"') inString = true;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) { try { return JSON.parse(html.slice(start, i + 1)); } catch (e) { return null; } }
  }
  return null;
}
// The listing's own record on its page (the page also carries similar homes, so match the id)
function recordOf(html, id) {
  const mark = `"id":"${id}"`;
  for (let at = html.indexOf(mark); at >= 0; at = html.indexOf(mark, at + 1)) {
    for (let s = html.lastIndexOf('{', at), tries = 0; s >= 0 && tries < 12; s = html.lastIndexOf('{', s - 1), tries++) {
      const o = objectAt(html, s);
      if (o && o.id === id && typeof o.active === 'boolean' && 'rent' in o) return o;
      if (s === 0) break;
    }
  }
  return null;
}

async function check(key) {
  const hit = memo.get(key);
  if (hit && Date.now() - hit.t < FRESH_MS) return hit.r;
  const path = HOMES[key], id = path.match(/\/([0-9a-f]{32})\//)[1];
  try {
    const res = await fetch('https://www.nobroker.in' + path, {
      headers: { 'user-agent': 'rent-finder/1.0 (availability check)' }, signal: AbortSignal.timeout(9000),
    });
    const o = res.ok ? recordOf(await res.text(), id) : null;
    if (!o) return null;
    const t = Date.now();
    const r = { open: o.active, seen: ist(t).slice(0, 16), rent: o.rent || null, avail: o.availableFrom ? ist(o.availableFrom).slice(0, 10) : '' };
    if (!o.active) r.why = /^LETOUT/.test(o.inactiveReason || '') ? 'rented' : 'closed';
    memo.set(key, { t, r });
    return r;
  } catch (e) { return null; }
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') { res.statusCode = 405; return res.end(); }
  const asked = (new URL(req.url, 'http://x').searchParams.get('ids') || '').split(',');
  const keys = [...new Set(asked)].filter(k => Object.hasOwn(HOMES, k)).slice(0, MAX_IDS), homes = {};
  const queue = [...keys];
  await Promise.all(Array.from({ length: AT_ONCE }, async () => { for (let k; (k = queue.shift());) homes[k] = await check(k); }));
  const complete = keys.length > 0 && keys.every(k => homes[k]);
  res.statusCode = keys.length ? 200 : 400;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', complete ? 'public, max-age=0, s-maxage=600' : 'no-store');
  res.end(JSON.stringify({ homes }));
};
module.exports.recordOf = recordOf;
