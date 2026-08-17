import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const robots = `User-agent: *
Allow: /

Sitemap: ${process.env.VITE_SITE_URL}/sitemap.xml`;

const publicPath = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicPath)) {
  fs.mkdirSync(publicPath, { recursive: true });
}

fs.writeFileSync(path.join(publicPath, 'robots.txt'), robots);
console.log('✅ robots.txt generated!');