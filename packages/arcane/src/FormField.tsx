import { useId, type InputHTMLAttributes } from 'react';

type FieldValue =
  | { kind: 'text' | 'textarea' | 'date' | 'time' | 'color'; value: string; onChange: (value: string) => void; placeholder?: string }
  | { kind: 'switch' | 'checkbox'; value: boolean; onChange: (value: boolean) => void };

export type FormFieldProps = FieldValue & { label: string; name?: string; description?: string; error?: string; disabled?: boolean; required?: boolean };

export function FormField(props: FormFieldProps) {
  const { label, name, description, error, disabled, required } = props;
  const id = useId();
  const inputProps = {
    id, name, disabled, required,
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': [description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(' ') || undefined,
  };
  return <div className="arc-form-field" data-kind={props.kind}>
    <label htmlFor={id}>{label}</label>
    {description && <small id={`${id}-description`}>{description}</small>}
    {renderInput(props, inputProps)}
    {error && <p id={`${id}-error`} className="arc-field-error">{error}</p>}
  </div>;
}

function renderInput(props: FormFieldProps, attributes: InputHTMLAttributes<HTMLInputElement>) {
  const { id, name, disabled, required, 'aria-invalid': invalid, 'aria-describedby': describedBy } = attributes;
  const shared = { id, name, disabled, required, 'aria-invalid': invalid, 'aria-describedby': describedBy };
  switch (props.kind) {
    case 'checkbox':
    case 'switch':
      return <input {...shared} className="arc-field-toggle" type="checkbox" role={props.kind === 'switch' ? 'switch' : undefined} checked={props.value} onChange={event => props.onChange(event.target.checked)} />;
    case 'textarea':
      return <textarea {...shared} className="arc-control" value={props.value} placeholder={props.placeholder} onChange={event => props.onChange(event.target.value)} />;
    default:
      return <input {...shared} className="arc-control" type={props.kind} value={props.value} placeholder={props.placeholder} onChange={event => props.onChange(event.target.value)} />;
  }
}
