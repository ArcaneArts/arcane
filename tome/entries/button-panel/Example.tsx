import { useState } from 'react';
import { ButtonPanel } from '@arcanearts/react';
import { Download, Eye } from 'lucide-react';

export type Settings = { compact: boolean; allowExport: boolean };

export default function Example({ compact, allowExport }: Settings) {
  const [result, setResult] = useState('No action yet');
  return <div className="panel-example">
    <ButtonPanel label="Proof actions" compact={compact} actions={[
      { id: 'preview', label: 'Preview proof', icon: <Eye size={16} />, onPress: () => setResult('Preview opened') },
      { id: 'export', label: 'Export', icon: <Download size={16} />, disabled: !allowExport, onPress: () => setResult('Export prepared') },
    ]} />
    <output>{result}</output>
  </div>;
}
