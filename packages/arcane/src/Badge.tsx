export type BadgeProps = { children: string; tone?: 'neutral' | 'accent' };

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className="arc-badge" data-tone={tone}>{children}</span>;
}
