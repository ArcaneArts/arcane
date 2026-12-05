import { PreviewCard } from '@arcanearts/react';

export type Settings = { title: string; description: string };

export default function Example({ title, description }: Settings) {
  return <div style={{ width: 'min(100%, 22rem)' }}><PreviewCard href="#/screens/proof-lab" title={title}
    description={description} preview={<img src="./tome-registration.svg" alt="" />} /></div>;
}
