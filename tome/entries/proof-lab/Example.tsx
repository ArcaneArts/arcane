import { useEffect, useState } from 'react';
import { ActionButton, AnimatedSurface, GlassSurface, ImageEffect, MarkdownView, ScreenLayout, Tabbed, type ImageEffectKind } from '@arcanearts/react';

export const filters = ['rgb', 'edge', 'frost', 'pixelate-blur', 'warp'] as const satisfies readonly ImageEffectKind[];
export type Settings = { filter: typeof filters[number]; glass: boolean; motion: boolean };
const proof = '/tome-registration.svg';
const notes = '### Registration checklist\n\n- Check the middle crosshairs against the original.\n- Inspect color separation near the outside marks.\n- Record alignment before sending the plates to press.';

export default function Example({ filter, glass, motion }: Settings) {
  const [original, setOriginal] = useState(false);
  const [review, setReview] = useState<'unreviewed' | 'checking' | 'checked'>('unreviewed');
  useEffect(() => {
    if (review !== 'checking') return;
    const timer = window.setTimeout(() => setReview('checked'), 1400);
    return () => window.clearTimeout(timer);
  }, [review]);

  return <div className="screen-specimen proof-lab">
    <ScreenLayout label="Proof inspection" header={<div className="proof-lab-header"><h3>Registration proof</h3></div>}
      footer={<div className="proof-lab-footer"><span role="status">{review === 'checking' ? 'Checking proof' : review === 'checked' ? 'Proof checked' : 'Awaiting check'}</span>
        <ActionButton label={review === 'checked' ? 'Check again' : 'Check proof'} disabled={review === 'checking'} onClick={() => setReview('checking')} /></div>}>
      <Tabbed label="Proof views" items={[
        { id: 'preview', label: 'Proof', children: <div className="proof-lab-art">
          <ImageEffect src={proof} alt="Three blue registration targets" effect={original ? 'original' : filter} />
          <GlassSurface disabled={!glass} className="proof-lab-controls">
            <ActionButton label="Show original" aria-pressed={original} onClick={() => setOriginal(current => !current)} />
          </GlassSurface>
          {review === 'checking' && <AnimatedSurface variant="loader" color="#9daafa" playing={motion} className="proof-lab-loader" />}
        </div> },
        { id: 'notes', label: 'Notes', children: <MarkdownView markdown={notes} label="Proof notes" /> },
      ]} />
    </ScreenLayout>
  </div>;
}
