import { useState } from 'react';
import { Combobox } from '@arcanearts/react';

export type Settings = { roster: 'available' | 'all' };
const reviewers = [{ value: 'mira', label: 'Mira Chen' }, { value: 'leo', label: 'Leo Grant', disabled: true }, { value: 'imani', label: 'Imani Cole' }];
export default function Example({ roster }: Settings) {
  const [value, setValue] = useState<string | null>(null);
  return <Combobox label="Reviewer" options={roster === 'all' ? reviewers : reviewers.filter(person => !person.disabled)}
    value={value} onChange={setValue} placeholder="Find a reviewer" />;
}
