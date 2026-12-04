import { useId, type CSSProperties } from 'react';

export type CascadePreset = 'cascade' | 'flower' | 'prism' | 'orb' | 'gem';
export type GlyphPreset = 'glyph' | 'arcane-1' | 'arcane-2' | 'arcane-3' | 'arcane-4' | 'arcane-5' | 'arcane-6';
export type LuxPreset = 'lux' | 'bump' | 'ping' | 'reactor' | 'star';
export type AnimatedSurfaceVariant = 'lens' | 'loader' | CascadePreset | GlyphPreset | LuxPreset;
export type AnimatedSurfaceProps = {
  variant?: AnimatedSurfaceVariant;
  label?: string;
  color?: string;
  intensity?: number;
  tempo?: number;
  playing?: boolean;
  className?: string;
};

const range = (length: number) => Array.from({ length }, (_, index) => index);
const cascadeSides = { cascade: 6, flower: 10, prism: 3, orb: 40, gem: 4 } satisfies Record<CascadePreset, number>;
const glyphTips = { glyph: 5, 'arcane-1': 3, 'arcane-2': 4, 'arcane-3': 5, 'arcane-4': 6, 'arcane-5': 7, 'arcane-6': 8 } satisfies Record<GlyphPreset, number>;
const luxRays = { lux: 9, bump: 1, ping: 3, reactor: 13, star: 5 } satisfies Record<LuxPreset, number>;

function isPreset<Preset extends string>(variant: string, presets: Record<Preset, number>): variant is Preset {
  return Object.hasOwn(presets, variant);
}

function polygon(sides: number, radius: number, inner = radius, offset = 0) {
  const vertices = inner === radius ? sides : sides * 2;
  return range(vertices).map(index => {
    const angle = offset - Math.PI / 2 + 2 * Math.PI * index / vertices;
    const distance = index % 2 === 0 ? radius : inner;
    return `${(Math.cos(angle) * distance).toFixed(2)},${(Math.sin(angle) * distance).toFixed(2)}`;
  }).join(' ');
}

function Artwork({ variant, light }: { variant: AnimatedSurfaceVariant; light: string }) {
  if (variant === 'lens') return <>
    <circle r={84} fill={light} opacity=".58" />
    <g className="arc-effect-spin">
      <ellipse cx={-7} cy={1} rx={51} ry={48} fill="none" stroke="currentColor" strokeWidth={5} opacity=".45" />
      <path d="M-65 0C-50-39 31-76 58-35C84 3 18 64-41 51C-69 45-76 22-65 0Z" fill="none" stroke="currentColor" strokeWidth={2} />
      <path d="M-58 19Q-44-56 41-59M-48 50Q43 55 66-17" fill="none" stroke="#ebf0ff" strokeWidth={2} opacity=".72" />
    </g>
    <circle r={35} fill="#090916" />
  </>;

  if (variant === 'loader') return <>
    <circle r={64} fill={light} opacity=".28" />
    <g className="arc-effect-spin arc-effect-fast" fill="none" strokeWidth={3} strokeLinecap="round">
      <path d="M-56 0a56 56 0 0 1 104-29" stroke="currentColor" />
      <path d="M51-14a42 42 0 0 1-76 32" stroke="#b9caff" opacity=".72" />
      <path d="M-30 1C-11-38 31-17 39 4C16 43-33 39-39 16" stroke="#8097de" opacity=".69" />
    </g>
  </>;

  if (isPreset(variant, cascadeSides)) {
    const sides = cascadeSides[variant];
    return <>
      <circle r={95} fill={light} opacity=".42" />
      {range(6).map(level => <polygon key={level} className="arc-effect-wave" style={{ '--arc-effect-phase': level } as CSSProperties}
        points={polygon(sides, 26 + level * 11, variant === 'flower' ? 18 + level * 7 : 26 + level * 11, level * .12)}
        fill="none" stroke="currentColor" strokeWidth={level % 2 === 0 ? 2.2 : .9} opacity={.92 - level * .085} />)}
    </>;
  }

  if (isPreset(variant, glyphTips)) {
    const tips = glyphTips[variant];
    return <>
      <circle r={86} fill={light} opacity=".29" />
      <g className="arc-effect-spin arc-effect-slow" fill="none" stroke="currentColor">
        <circle r={71} strokeWidth={.65} opacity=".6" />
        <circle r={65} strokeDasharray={`${tips * 2} 6`} />
        <polygon points={polygon(tips, 60, variant === 'glyph' ? 40 : 23)} strokeWidth={1.6} />
        <polygon points={polygon(tips, 42, 19, Math.PI / tips)} strokeWidth={.8} opacity=".72" />
        {range(tips).map(index => <path key={index} transform={`rotate(${360 * index / tips})`} d="M0-76v9m-2 1h4m-4 5 2 2 2-2" strokeWidth={1.2} />)}
      </g>
      <circle r={5} fill="currentColor" />
    </>;
  }

  const rays = luxRays[variant];
  return <>
    <g className="arc-effect-spin">
      {range(rays).map(index => <ellipse key={index} transform={`rotate(${360 * index / rays})`}
        cy={variant === 'bump' ? 0 : -25} rx={variant === 'reactor' ? 11 : 20} ry={variant === 'star' ? 63 : 46}
        opacity={variant === 'reactor' ? .42 : .65} fill={light} />)}
    </g>
    <circle className="arc-effect-wave" r={variant === 'ping' ? 65 : 38} fill="none" stroke="currentColor" opacity=".6" />
    <circle r={22} fill={light} />
  </>;
}

export function AnimatedSurface({ variant = 'lens', label, color = 'var(--arc-accent)', intensity = .85, tempo = 1,
  playing = true, className }: AnimatedSurfaceProps) {
  const id = useId();
  const style = { color, '--arc-effect-intensity': intensity, '--arc-effect-duration': `${8 / Math.max(.1, tempo)}s` } as CSSProperties;
  return <div className={className ? `arc-animated-surface ${className}` : 'arc-animated-surface'} style={style}
    role={label ? variant === 'loader' ? 'status' : 'img' : undefined} aria-label={label} aria-hidden={!label || undefined}
    data-variant={variant} data-playing={playing && tempo > 0}>
    <svg viewBox="-120 -100 240 200" aria-hidden="true">
      <defs><radialGradient id={id}>
        <stop offset="0" stopColor="currentColor" stopOpacity={.98} />
        <stop offset=".45" stopColor="currentColor" stopOpacity={.46} />
        <stop offset="1" stopColor="currentColor" stopOpacity={0} />
      </radialGradient></defs>
      <g className="arc-effect-art" key={variant}><Artwork variant={variant} light={`url(#${id})`} /></g>
    </svg>
  </div>;
}
