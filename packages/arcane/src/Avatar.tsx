import { Avatar as Primitive } from 'radix-ui';

export type AvatarProps = {
  name: string;
  src?: string;
  decorative?: boolean;
  size?: 'small' | 'medium' | 'large';
};

export function Avatar({ name, src, decorative = false, size = 'medium' }: AvatarProps) {
  const words = name.trim().split(/\s+/);
  const initials = [words[0], ...(words.length > 1 ? [words.at(-1)] : [])]
    .map(word => Array.from(word ?? '')[0]).join('').toLocaleUpperCase();
  return <Primitive.Root className="arc-avatar" data-size={size} role={decorative ? undefined : 'img'}
    aria-label={decorative ? undefined : name} aria-hidden={decorative || undefined}>
    {src && <Primitive.Image src={src} alt="" />}
    <Primitive.Fallback>{initials}</Primitive.Fallback>
  </Primitive.Root>;
}
