import { useId, useState } from 'react';
import { Button } from '@arcanearts/react';
import { Send, Star } from 'lucide-react';

export const secondaryStyles = ['outline', 'quiet', 'inline'] as const;
export type Settings = { secondary: typeof secondaryStyles[number]; offline: boolean; iconOnly: boolean };

export default function Example({ secondary, offline, iconOnly }: Settings) {
  const reason = useId();
  const [important, setImportant] = useState(false);
  const [status, setStatus] = useState('Draft not saved');
  return <div className="example-panel">
    <p className="example-meta">Reply to Mara Lin · Thursday proofs</p>
    <p className="example-body">The cover crop looks right. I’ll send the final files after the colour pass.</p>
    <div className="example-actions">
      <Button label="Send reply" icon={<Send size={16} />} variant="solid" disabled={offline}
        aria-describedby={offline ? reason : undefined} onClick={() => setStatus('Reply sent')} />
      <Button label="Save draft" variant={secondary} onClick={() => setStatus('Draft saved')} />
      <Button label="Mark important" icon={<Star size={16} fill={important ? 'currentColor' : 'none'} />} iconOnly={iconOnly}
        aria-pressed={important} onClick={() => setImportant(value => !value)} />
    </div>
    {offline && <p id={reason} className="example-note">You’re offline. Save the draft now and send it when you reconnect.</p>}
    <output>{status}{important ? ' · Marked important' : ''}</output>
  </div>;
}
