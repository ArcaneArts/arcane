import { createServer } from 'vite';

const server = await createServer({
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  ssr: { noExternal: ['@arcanearts/react'] },
});

try {
  const library = await server.ssrLoadModule('@arcanearts/react');
  const { entries } = await server.ssrLoadModule('/src/catalog/registry.ts');
  const controls = entries.filter(entry => entry.section === 'components');
  const slugs = new Set(controls.map(entry => entry.slug));
  for (const name of Object.keys(library).filter(name => !name.startsWith('__'))) {
    const slug = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
    if (!slugs.has(slug)) throw new Error(`${name} has no component entry: ${slug}`);
  }
  const figures = new Set();
  for (const entry of entries) {
    if (figures.has(entry.number)) throw new Error(`Duplicate figure number ${entry.number}: ${entry.slug}`);
    figures.add(entry.number);
    console.log(`${entry.title}: tome/entries/${entry.slug}/README.md`);
  }
  console.log(`${controls.length} components; ${entries.length} documented catalog entries.`);
} finally {
  await server.close();
}
