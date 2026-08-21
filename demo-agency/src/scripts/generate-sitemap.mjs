import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateSitemap, generateSitemapXML } from '../lib/sitemap.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const entries = generateSitemap();
for (let i = 0; i < entries.length; i++){
  entries[i].url = `${process.env.VITE_SITE_URL}${entries[i].url}`
}

const xml = generateSitemapXML(entries);

const publicPath = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicPath)) {
  fs.mkdirSync(publicPath, { recursive: true });
}
fs.writeFileSync(path.join(publicPath, 'sitemap.xml'), xml);
console.log(`✅ sitemap.xml generated! (${entries.length} entries)`);