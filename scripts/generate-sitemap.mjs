// Generates sitemap.xml and robots.txt for the built site using available routes and dynamic content
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const BASE_URL = process.env.SITE_URL || 'https://website-donghua.site';

// Static routes in the app
const staticRoutes = [
  '/',
  '/latest-releases',
  '/newest',
  '/popular-series',
  '/donation-page',
  '/about-us',
  '/contact-us',
  '/privacy-policy',
  '/disclaimer',
  '/dmca',
  '/bookmarks',
  '/anime-histroy',
  '/search'
];

// Try to load prerendered data for series to build dynamic URLs from dist or sample JSON
function loadSeriesTitles() {
  // Prefer sample data committed in repo for now (no build-time Firebase)
  try {
    const samplePath = path.join(ROOT, '777sample-data.json');
    const raw = fs.readFileSync(samplePath, 'utf-8');
    const json = JSON.parse(raw);
    const series = json?.entities?.series || [];
    return series.map((s) => s.title).filter(Boolean);
  } catch (e) {
    return [];
  }
}

function slugify(title) {
  return String(title)
    .toLowerCase()
    .replace(/\[/g, '')
    .replace(/\]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

function buildUrls() {
  const urls = new Set();
  staticRoutes.forEach((r) => urls.add(r));

  const titles = loadSeriesTitles();
  titles.forEach((t) => {
    const seriesSlug = slugify(t);
    urls.add(`/anime/${seriesSlug}`);
    // Also add an episode URL heuristic for discovery
    urls.add(`/${seriesSlug}-episode-1`);
  });
  return Array.from(urls);
}

function writeSitemap(urls) {
  const now = new Date().toISOString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    urls.map((u) => `\n  <url>\n    <loc>${BASE_URL}${u}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>${u === '/' ? '1.0' : '0.7'}</priority>\n  </url>`).join('') +
    `\n</urlset>\n`;

  fs.mkdirSync(DIST, { recursive: true });
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml, 'utf-8');
}

function writeRobots() {
  const content = `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`;
  fs.mkdirSync(DIST, { recursive: true });
  fs.writeFileSync(path.join(DIST, 'robots.txt'), content, 'utf-8');
}

function main() {
  const urls = buildUrls();
  writeSitemap(urls);
  writeRobots();
  console.log(`Generated sitemap.xml with ${urls.length} URLs and robots.txt`);
}

main();
