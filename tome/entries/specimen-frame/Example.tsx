import { SpecimenFrame, type FramePattern } from '@arcanearts/react';
import { Box } from 'lucide-react';

export const patterns = ['dots', 'grid', 'plain'] as const satisfies readonly FramePattern[];
export type Settings = { pattern: FramePattern };

export default function Example({ pattern }: Settings) {
  return <div className="frame-example"><SpecimenFrame label="Frame sample" pattern={pattern}>
    <Box size={28} strokeWidth={1.5} aria-hidden="true" />
  </SpecimenFrame></div>;
}
