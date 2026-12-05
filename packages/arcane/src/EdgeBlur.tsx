import type { CSSProperties } from 'react';

export type EdgeBlurProps = {
  edge: 'top' | 'bottom';
  tint?: number;
  className?: string;
};

// Each mask fades over one band. Paint the finest radius first so the
// neighbouring radii meet without leaving an unfiltered copy of the text.
const bands = Array.from({ length: 8 }, (_, index): CSSProperties & Record<`--arc-${string}`, string> => {
  const step = index + 1;
  return {
    '--arc-edge-radius': `${16 * (step / 8) ** 2}px`,
    '--arc-mask-start': `${step * .375}rem`,
    '--arc-mask-end': `${index * .375}rem`,
  };
});

export function EdgeBlur({ edge, tint = 58, className }: EdgeBlurProps) {
  return <span aria-hidden="true" className={className ? `arc-edge-blur ${className}` : 'arc-edge-blur'} data-edge={edge}
    style={{ '--arc-edge-tint': `${tint}%` } as CSSProperties}>
    {bands.map(style => <span key={style['--arc-edge-radius']} className="arc-edge-blur-band" style={style} />)}
    <span className="arc-edge-blur-tint" />
  </span>;
}
