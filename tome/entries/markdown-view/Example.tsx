import { MarkdownView } from '@arcanearts/react';

export const samples = ['notes', 'table', 'raw HTML'] as const;
export type Settings = { sample: typeof samples[number]; allowImages: boolean };
const text = {
  notes: '## Press notes\n\n> Pull one proof before restarting the run.\n\n- Check the blue plate.\n- Record the paper lot.\n\nSee the [screen layout](#/components/screen-layout).\n\n```txt\npress: B\nstock: uncoated\n```',
  table: '## Ink record\n\n| Plate | Density |\n| --- | ---: |\n| Blue | 1.28 |\n| Black | 1.44 |\n\n- [x] Calibrate densitometer\n- [ ] Check dried sheet\n\n![Registration marks](./tome-registration.svg)',
  'raw HTML': '## Imported note\n\n<iframe src="about:blank" title="Embedded frame"></iframe>\n\n[Unsafe link](javascript:alert%281%29) is shown as text.',
};

export default function Example({ sample, allowImages }: Settings) {
  return <div className="collection-specimen"><MarkdownView label="Proof note" markdown={text[sample]} allowImages={allowImages} /></div>;
}
