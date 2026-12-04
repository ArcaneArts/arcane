import { useRef, useState } from 'react';
import { ActionButton, ToastStack, type ToastNotice } from '@arcanearts/react';

export const placements = ['top', 'bottom'] as const;
export type Settings = { placement: typeof placements[number]; duration: number; persist: boolean; dismissible: boolean };

export default function Example({ placement, duration, persist, dismissible }: Settings) {
  const sequence = useRef(0);
  const [notices, setNotices] = useState<ToastNotice[]>([]);
  return <div className="toast-example">
    <ActionButton label="Save a proof" variant="outline" onClick={() => {
      const number = ++sequence.current;
      setNotices(current => [...current, { id: String(number), title: `Proof ${number} saved`, description: 'Available on your desk.',
        duration: persist ? null : duration, dismissible }]);
    }} />
    <ToastStack notices={notices} placement={placement} anchor="container" onDismiss={id => setNotices(current => current.filter(notice => notice.id !== id))} />
  </div>;
}
