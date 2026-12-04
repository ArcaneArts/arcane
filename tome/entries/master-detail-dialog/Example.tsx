import { useState } from 'react';
import { ActionButton, MasterDetailDialog, Tile } from '@arcanearts/react';
import { BookOpen, PanelTop } from 'lucide-react';

export type Settings = { oneItem: boolean; hideSingle: boolean };

export default function Example({ oneItem, hideSingle }: Settings) {
  const [open, setOpen] = useState(false);
  const [cover, setCover] = useState(true);
  const items = [
    { id: 'interior', label: 'Interior', description: '12 pages', icon: <BookOpen size={17} />, children: <p>Interior proofs are ready for a second review.</p> },
    { id: 'cover', label: 'Cover', description: '1 sheet', icon: <PanelTop size={17} />,
      children: <Tile title="Include cover proof" mode="switch" value={cover} onChange={setCover} /> },
  ];
  return <MasterDetailDialog open={open} onOpenChange={setOpen} title="Edition parts" description="Choose a part to see its proof details."
    trigger={<ActionButton label="Open edition parts" variant="outline" />} hideSingle={hideSingle} items={oneItem ? items.slice(0, 1) : items} />;
}
