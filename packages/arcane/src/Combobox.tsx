import { useState } from 'react';
import { Combobox as Root, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxLabel, ComboboxList, createComboboxController } from '@ui-sdk/react/combobox';

export type ComboboxProps = {
  label: string;
  options: { value: string; label: string; disabled?: boolean }[];
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
};

export function Combobox({ label, options, value, onChange, placeholder }: ComboboxProps) {
  const [controller] = useState(() => createComboboxController<string>());
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  return <div className="arc-combobox" ref={setHost} data-arc-escape-local={open ? '' : undefined}>
    <Root<string> items={options} value={value} onValueChange={onChange} onOpenChange={setOpen}
      controller={controller} container={host} presentation="popover">
      <ComboboxLabel>{label}</ComboboxLabel>
      <ComboboxInput className="arc-control" placeholder={placeholder} onKeyDown={event => {
        if (event.key === 'Escape' && controller.isOpen()) {
          event.stopPropagation();
          controller.close({ reason: 'escape-key' });
        }
      }} />
      <ComboboxContent className="arc-options" sideOffset={4}>
        <ComboboxList /><ComboboxEmpty>No matches</ComboboxEmpty>
      </ComboboxContent>
    </Root>
  </div>;
}
