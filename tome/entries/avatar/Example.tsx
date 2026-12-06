import { Avatar } from '@arcanearts/react';

export type Settings = { image: 'loaded' | 'absent' | 'failed' };
export default function Example({ image }: Settings) {
  const src = image === 'loaded' ? './tome-registration.svg' : image === 'failed' ? 'data:image/png;base64,AA==' : undefined;
  return <div className="specimen-actions"><Avatar name="Press Studio" src={src} decorative size="large" /><strong>Press Studio</strong></div>;
}
