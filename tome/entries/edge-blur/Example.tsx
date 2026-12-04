import { EdgeBlur, type EdgeBlurProps } from '@arcanearts/react';

export type Settings = Required<Pick<EdgeBlurProps, 'edge' | 'tint'>>;
export const edges = ['top', 'bottom'] as const;

export default function Example({ edge, tint }: Settings) {
  return <div className="edge-example" tabIndex={0} role="region" aria-label="Scrollable blur sample">
    {edge === 'top' && <SampleBar edge={edge} tint={tint} />}
    <div className="edge-example-lines">
      {['01 / Typesetting', '02 / Proofing', '03 / Registration', '04 / Color separation', '05 / Binding', '06 / Packing'].map(label => <div key={label}>{label}</div>)}
    </div>
    {edge === 'bottom' && <SampleBar edge={edge} tint={tint} />}
  </div>;
}

function SampleBar({ edge, tint }: Settings) {
  return <div className="edge-example-bar" data-edge={edge}><EdgeBlur edge={edge} tint={tint} />Production notes</div>;
}
