import { Gutter } from '@arcanearts/react';

export type Settings = { enabled: boolean; width: number };

export default function Example({ enabled, width }: Settings) {
  return <div className="gutter-example" style={{ width }}><Gutter enabled={enabled}>
    <div>Notes at the edge</div>
  </Gutter></div>;
}
