import { useState } from 'react';
import { Section, ListTile } from '@arcanearts/react';
import { Files } from 'lucide-react';

export type Settings = { sticky: boolean; glass: boolean; expandable: boolean };

export default function Example({ sticky, glass, expandable }: Settings) {
  const [open, setOpen] = useState(true);
  return <div className="section-example" tabIndex={0} role="region" aria-label="Scrollable proofs">
    <Section title="Approved proofs" description="Scroll to compare the header settings" leading={<Files size={18} aria-hidden="true" />}
      sticky={sticky} glass={glass} disclosure={expandable ? { open, onOpenChange: setOpen } : undefined}>
      {['Cover', 'Title page', 'Contents', 'Introduction', 'Chapter one', 'Chapter two', 'Colophon', 'Back cover'].map((title, index) =>
        <ListTile key={title} title={title} description={`Proof ${index + 1}`} />)}
    </Section>
  </div>;
}
