import { useState, type CSSProperties, type ReactNode } from 'react';

export type ImageViewProps = {
  alt: string;
  src?: string;
  previewSrc?: string;
  fit?: 'cover' | 'contain' | 'fill' | 'scale-down';
  position?: string;
  aspectRatio?: number;
  fallback?: ReactNode;
  hideOnError?: boolean;
  loading?: 'eager' | 'lazy';
};

export function ImageView(props: ImageViewProps) {
  return <ImageFrame key={props.src} {...props} />;
}

function ImageFrame({ alt, src, previewSrc, fit = 'cover', position = 'center', aspectRatio = 1.5,
  fallback = 'Image unavailable.', hideOnError = false, loading = 'lazy' }: ImageViewProps) {
  const [status, setStatus] = useState<'pending' | 'loaded' | 'failed'>('pending');
  if (status === 'failed' && hideOnError) return null;
  const orientation = { objectFit: fit, objectPosition: position } satisfies CSSProperties;
  return <div className="arc-image-view" data-state={status} style={{ aspectRatio }} aria-busy={status === 'pending'}>
    {status === 'pending' && previewSrc && <img alt="" className="arc-image-preview" src={previewSrc} style={orientation} />}
    {status !== 'failed' && src && <img alt={alt} className="arc-image-full" src={src} style={orientation} loading={loading}
      onLoad={() => setStatus('loaded')} onError={() => setStatus('failed')} />}
    {status === 'pending' && !src && alt && <span role="img" aria-label={alt} />}
    {status === 'failed' && <div className="arc-image-fallback" aria-label={alt || undefined}>{fallback}</div>}
  </div>;
}
