import { useEffect, useState } from 'react';
import { ImageView, type ImageViewProps } from '@arcanearts/react';

export const fits = ['cover', 'contain', 'fill', 'scale-down'] as const;
export const sources = ['proof', 'loading', 'broken'] as const;
export type Settings = { fit: typeof fits[number]; source: typeof sources[number]; preview: boolean; hideOnError: boolean };
const svg = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 230">${body}</svg>`)}`;
const proof = svg('<path fill="#171925" d="M0 0h640v230H0z"/><circle cx="320" cy="115" r="98" fill="#42609b"/><circle cx="320" cy="115" r="67" fill="#7492c8"/><path stroke="#f3eedc" stroke-width="5" d="M130 115h380M320 22v186M158 58h324M158 172h324"/>');
const previewSrc = svg('<path fill="#171925" d="M0 0h640v230H0z"/><circle cx="320" cy="115" r="85" fill="#546da5"/>');

export default function Example({ fit, source, preview, hideOnError }: Settings) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (source !== 'proof') { setReady(false); return; }
    const timer = window.setTimeout(() => setReady(true), 480);
    return () => window.clearTimeout(timer);
  }, [source]);
  const src: ImageViewProps['src'] = source === 'loading' ? undefined : source === 'broken' ? 'data:image/png;base64,invalid' : ready ? proof : undefined;
  return <div className="collection-specimen"><ImageView alt="Blue print registration target" src={src}
    previewSrc={preview ? previewSrc : undefined} fit={fit} hideOnError={hideOnError} loading="eager" /></div>;
}
