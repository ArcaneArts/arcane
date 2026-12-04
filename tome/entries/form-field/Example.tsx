import { useState } from 'react';
import { FormField, type FormFieldProps } from '@arcanearts/react';

export const kinds = ['text', 'textarea', 'date', 'time', 'color', 'checkbox', 'switch'] as const satisfies readonly FormFieldProps['kind'][];
export type Settings = { kind: typeof kinds[number]; disabled: boolean; showError: boolean };

export default function Example({ kind, disabled, showError }: Settings) {
  return <FieldSample key={kind} kind={kind} disabled={disabled} showError={showError} />;
}

function FieldSample({ kind, disabled, showError }: Settings) {
  const [checked, setChecked] = useState(false);
  const [value, setValue] = useState(kind === 'color' ? '#7862ce' : '');
  const error = showError ? 'Review this value before publishing.' : undefined;
  const boolean = kind === 'checkbox' || kind === 'switch';
  return <div className="input-example">
    {boolean ? <FormField label="Include a cover" kind={kind} value={checked} onChange={setChecked} disabled={disabled} error={error} /> :
      <FormField label="Edition detail" kind={kind} value={value} onChange={setValue} disabled={disabled} error={error} description="Set this for the next proof." />}
    <output>{boolean ? (checked ? 'Included' : 'Not included') : value || 'No value entered'}</output>
  </div>;
}
