import type { Spec } from './model';

const modules = import.meta.glob<Spec>('../../entries/*/entry.tsx', { eager: true, import: 'default' });
const files = import.meta.glob<string>('../../entries/*/{README.md,Example.tsx}', { eager: true, import: 'default', query: '?raw' });

function readFile(path: string) {
  const text = files[path];
  if (!text?.trim()) throw new Error(`Missing catalog source: ${path}`);
  return text;
}

export const entries = Object.entries(modules).map(([path, spec]) => {
  const folder = path.slice(0, path.lastIndexOf('/'));
  const slug = folder.slice(folder.lastIndexOf('/') + 1);
  return { ...spec, slug, href: `#/${spec.section}/${slug}`,
    markdown: readFile(`${folder}/README.md`), source: readFile(`${folder}/Example.tsx`) };
}).sort((left, right) => left.number - right.number);

export type Entry = typeof entries[number];
export const plate = (number: number) => String(number).padStart(2, '0');
