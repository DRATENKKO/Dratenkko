import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = path.resolve('public', 'plantillas');

const demos = {
  'belleza-barberia': { image: 'barberia.webp', accent: '#8b5a2b', heroId: 'photo-1503951914875-452162b0f3f1' },
  'botilleria-express': { image: 'botilleria.webp', accent: '#0f766e', heroId: 'photo-1510812431401-41d2bd2722f3' },
  'catalogo-light': { image: 'catalogo.webp', accent: '#2563eb', heroId: 'photo-1581092918056-0c4c3acd3789' },
  'gastronomia-local': { image: 'gastronomia.webp', accent: '#b45309', heroId: 'photo-1517248135467-4c7edcad34c4' },
  'mudanzas-fletes': { image: 'mudanzas.webp', accent: '#ea580c', localHero: /\/plantillas\/mudanzas-fletes\/_astro\/moving-truck\.[^"']+\.jpg/g },
  'panaderia-pasteleria': { image: 'panaderia-pasteleria.webp', accent: '#b45309', heroId: 'photo-1509440159596-0249088772ff' },
  panaderia: { image: 'panaderia.webp', accent: '#92400e', heroId: 'photo-1608198093002-ad4e005484ec' },
  pasteleria: { image: 'pasteleria.webp', accent: '#be476f', heroId: 'photo-1578985545062-69928b1d9587' },
  'salud-gestion': { image: 'salud.webp', accent: '#0f766e', heroId: 'photo-1576091160550-2173dba999ef' },
  'servicios-confianza': { image: 'servicios.webp', accent: '#4f46e5', heroId: 'photo-1556761175-b413da4baf72' },
  'turismo-cabanas': { image: 'turismo.webp', accent: '#15803d', heroId: 'photo-1500530855697-b586d89ba3ee' },
};

async function htmlFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(fullPath);
    return entry.isFile() && entry.name.endsWith('.html') ? [fullPath] : [];
  }));
  return nested.flat();
}

for (const [slug, config] of Object.entries(demos)) {
  const prefix = `/plantillas/${slug}`;
  const imagePath = `/template-assets/${config.image}`;
  const files = await htmlFiles(path.join(root, slug));

  for (const file of files) {
    let html = await fs.readFile(file, 'utf8');

    // Keep every hard-coded internal route inside its own mounted demo.
    html = html.replace(/(href|src|action)="\/(?!plantillas\/|template-assets\/|\/)/g, `$1="${prefix}/`);

    // Replace the main stock hero with the original image created for this business.
    if (config.heroId) {
      const escapedId = config.heroId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      html = html.replace(new RegExp(`https://images\\.unsplash\\.com/${escapedId}[^"']*`, 'g'), imagePath);
    }
    if (config.localHero) html = html.replace(config.localHero, imagePath);

    if (!html.includes('data-demo-polish')) {
      const polish = `<style data-demo-polish>html{scroll-behavior:smooth}header a.inline-flex{background:${config.accent}!important;color:#fff!important;border-color:transparent!important}header a.inline-flex:hover{filter:brightness(.92)}:focus-visible{outline:3px solid ${config.accent};outline-offset:3px}</style>`;
      html = html.replace('</head>', `${polish}</head>`);
    }

    // Make social previews point at the deployed demo artwork instead of placeholder domains.
    html = html.replace(/(<meta property="og:image" content=")[^"]*(")/g, `$1https://sebavb.dev${imagePath}$2`);
    html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/g, `$1https://sebavb.dev${imagePath}$2`);
    html = html.replace(/(<meta property="og:url" content=")[^"]*(")/g, `$1https://sebavb.dev${prefix}/$2`);

    await fs.writeFile(file, html);
  }
}

console.log(`Prepared ${Object.keys(demos).length} template demos.`);
