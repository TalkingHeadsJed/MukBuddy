#!/usr/bin/env node
/* Strip tracker <script src> tags that the prerender saved from runtime
 * injection (TEC-01, 2026-12-20). The real loaders stay in the page and inject
 * these again at runtime, so the baked copies only add duplicate, render-
 * blocking downloads (and a replayed Google Ads view-through hit).
 *
 * Removes ONLY <script> tags whose src starts with one of PREFIXES. The inline
 * Meta pixel block, inline posthog.init, gtag AW-1058129782, idpixel and the
 * Fraud Blocker loader are untouched.
 *
 * Used by scripts/prerender.js after each route is saved. CLI:
 *   node scripts/strip-baked-trackers.js <file.html> [...]   (in place)
 *   node scripts/strip-baked-trackers.js --check <file.html> [...]  (exit 1 if any remain)
 */
const fs = require("fs");

const PREFIXES = [
  "https://connect.facebook.net/signals/config/",
  "https://connect.facebook.net/en_US/fbevents.js",
  "https://us-assets.i.posthog.com/static/",
  "https://googleads.g.doubleclick.net/pagead/viewthroughconversion/",
];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");
const RE = new RegExp(
  `<script\\b[^>]*\\ssrc="(?:${PREFIXES.map(esc).join("|")})[^"]*"[^>]*>\\s*</script>`,
  "gi"
);

function stripBakedTrackers(html) {
  let n = 0;
  const out = String(html).replace(RE, () => { n++; return ""; });
  return { html: out, removed: n };
}

module.exports = { stripBakedTrackers, PREFIXES };

if (require.main === module) {
  const args = process.argv.slice(2);
  const check = args[0] === "--check";
  const files = check ? args.slice(1) : args;
  let bad = 0;
  for (const f of files) {
    const src = fs.readFileSync(f, "utf8");
    const { html, removed } = stripBakedTrackers(src);
    if (check) {
      if (removed) { bad++; console.error(`FAIL ${f}: ${removed} baked tracker script tag(s)`); }
    } else {
      if (removed) fs.writeFileSync(f, html, "utf8");
      console.log(`${f}: removed ${removed}`);
    }
  }
  if (check && bad) process.exit(1);
}
