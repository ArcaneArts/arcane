import { Badge } from '@arcanearts/react';

export type Settings = { status: 'awaiting' | 'approved' };
export default function Example({ status }: Settings) {
  return <div className="specimen-actions"><strong>Estuary foldout</strong>
    <Badge tone={status === 'approved' ? 'accent' : 'neutral'}>{status === 'approved' ? 'Approved for press' : 'Awaiting review'}</Badge></div>;
}
