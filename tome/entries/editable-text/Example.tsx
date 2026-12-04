import { useState } from 'react';
import { EditableText } from '@arcanearts/react';

export type Settings = { multiline: boolean; readOnly: boolean };

export default function Example({ multiline, readOnly }: Settings) {
  const [value, setValue] = useState('Untitled edition');
  return <div className="input-example"><EditableText label="edition title" value={value} onChange={setValue} multiline={multiline} readOnly={readOnly} /></div>;
}
