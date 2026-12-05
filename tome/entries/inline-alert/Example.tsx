import { useState } from 'react';
import { Button, InlineAlert } from '@arcanearts/react';

export type Settings = { announcement: 'polite' | 'assertive' };
export default function Example({ announcement }: Settings) {
  const [failed, setFailed] = useState(true);
  return failed ? <InlineAlert tone="error" announcement={announcement} action={{ label: 'Retry preview', onClick: () => setFailed(false) }}>
    The revision preview could not load.</InlineAlert> : <div><InlineAlert>Preview ready.</InlineAlert>
    <Button label="Simulate failure" onClick={() => setFailed(true)} /></div>;
}
