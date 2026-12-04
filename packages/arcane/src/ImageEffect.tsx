import { useEffect, useRef, useState } from 'react';
import { paintImageEffect, type ImageEffectKind } from './image-effect-pixels';

export type { ImageEffectKind } from './image-effect-pixels';

export type ImageEffectProps = {
  src: string;
  alt: string;
  effect?: ImageEffectKind;
  strength?: number;
  scale?: number;
  angle?: number;
  animate?: boolean;
  className?: string;
};

export function ImageEffect({ src, alt, effect = 'original', strength = 1, scale = 8,
  angle = 0, animate = false, className }: ImageEffectProps) {
  return <ImageEffectFrame key={src} {...{ src, alt, effect, strength, scale, angle, animate, className }} />;
}

function ImageEffectFrame({ src, alt, effect, strength, scale, angle, animate, className }: Required<Omit<ImageEffectProps, 'className'>> & Pick<ImageEffectProps, 'className'>) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  useEffect(() => {
    if (effect === 'original' || strength <= 0) { setDrawing(false); return; }
    const node = canvas.current;
    const context = node?.getContext('2d', { willReadFrequently: true });
    if (!node || !context) { setDrawing(false); return; }
    const image = new Image();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animated = animate && effect === 'warp';
    let visible = true;
    let frame = 0;
    let lastFrame = 0;
    let source: ImageData | undefined;
    let target: ImageData | undefined;

    function draw(time: number) {
      if (!source || !target || !context) return;
      paintImageEffect(source, target, { effect, strength: Math.min(1, strength), scale: Math.min(64, Math.max(1, scale)),
        angle: angle * Math.PI / 180, phase: animated && !reducedMotion.matches ? time / 900 : 0 });
      context.putImageData(target, 0, 0);
    }

    function tick(time: number) {
      if (time - lastFrame > 40) { draw(time); lastFrame = time; }
      frame = requestAnimationFrame(tick);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      if (source && visible && animated && !reducedMotion.matches) frame = requestAnimationFrame(tick);
      else if (reducedMotion.matches) draw(0);
    }

    const observer = animated ? new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; syncMotion(); }) : undefined;
    observer?.observe(node);
    if (animated) reducedMotion.addEventListener('change', syncMotion);
    image.onload = () => {
      const ratio = Math.min(1, (animated ? 320 : 640) / Math.max(image.naturalWidth, image.naturalHeight));
      node.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      node.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      try {
        context.drawImage(image, 0, 0, node.width, node.height);
        source = context.getImageData(0, 0, node.width, node.height);
      } catch {
        setDrawing(false);
        return;
      }
      target = context.createImageData(node.width, node.height);
      draw(0);
      setDrawing(true);
      syncMotion();
    };
    image.onerror = () => setDrawing(false);
    image.crossOrigin = 'anonymous';
    image.src = src;
    return () => {
      image.onload = null;
      image.onerror = null;
      observer?.disconnect();
      reducedMotion.removeEventListener('change', syncMotion);
      cancelAnimationFrame(frame);
    };
  }, [src, effect, strength, scale, angle, animate]);

  const filtered = drawing && effect !== 'original' && strength > 0;
  return <div className={className ? `arc-image-effect ${className}` : 'arc-image-effect'} data-effect={effect} data-renderer={filtered ? 'canvas' : 'image'}>
    <img alt={alt} src={src} />
    <canvas ref={canvas} aria-hidden="true" />
  </div>;
}
