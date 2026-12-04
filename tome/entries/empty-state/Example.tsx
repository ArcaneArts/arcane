import { useState } from 'react';
import { EmptyState, FancyIcon } from '@arcanearts/react';
import { Archive, Check } from 'lucide-react';

export type Settings = { message: string; showAction: boolean };

export default function Example({ message, showAction }: Settings) {
  const [created, setCreated] = useState(false);
  return <EmptyState icon={<FancyIcon icon={created ? <Check /> : <Archive />} />}
    title={created ? 'Draft created' : message} description={created ? 'Your draft is ready to edit.' : 'New drafts will show up here.'}
    action={showAction && <button type="button" className="screen-action" onClick={() => setCreated(value => !value)}>{created ? 'Clear draft' : 'Create draft'}</button>} />;
}
