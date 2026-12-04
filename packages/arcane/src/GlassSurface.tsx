import { createContext, useContext, useId, type CSSProperties, type ReactNode } from 'react';

export type GlassAppearance = 'flat' | 'blur' | 'ice' | 'sparkle' | 'liquid';

export type GlassSurfaceProps = {
  children: ReactNode;
  appearance?: GlassAppearance;
  blur?: number;
  tint?: number;
  radius?: number;
  disabled?: boolean;
  refractionSrc?: string;
  className?: string;
};

const GlassDisabled = createContext(false);

export function GlassSurface({ children, appearance = 'blur', blur = 12, tint = 52, radius = 16,
  disabled, refractionSrc, className }: GlassSurfaceProps) {
  const inheritedDisabled = useContext(GlassDisabled);
  const filter = useId();
  const stopped = disabled ?? inheritedDisabled;
  const mode = stopped ? 'flat' : appearance;
  const style = { '--arc-glass-blur': `${blur}px`, '--arc-glass-tint': `${tint}%`, borderRadius: radius } as CSSProperties;
  return <GlassDisabled.Provider value={stopped}>
    <div className={className ? `arc-glass ${className}` : 'arc-glass'} data-appearance={mode} style={style}>
      <span className="arc-glass-backdrop" aria-hidden="true">
        {mode === 'liquid' && refractionSrc && <svg className="arc-glass-refraction" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
          <defs><filter id={filter} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence baseFrequency=".012 .019" numOctaves={1} seed={4} result="field" />
            <feDisplacementMap in="SourceGraphic" in2="field" scale={20} xChannelSelector="R" yChannelSelector="G" />
          </filter></defs>
          <image href={refractionSrc} x={-12} y={-12} width={424} height={244} preserveAspectRatio="xMidYMid slice" filter={`url(#${filter})`} />
        </svg>}
      </span>
      <span className="arc-glass-finish" aria-hidden="true" />
      <div className="arc-glass-content">{children}</div>
    </div>
  </GlassDisabled.Provider>;
}
