import { useRef, useState } from 'react';
import { AdaptiveDialog, AdaptiveNavigation, Breadcrumbs, Button, Combobox, FilePicker, Popover, EmptyState, ListTile, SearchField } from '@arcanearts/react';
import { BookOpen, Layers3, Map, Newspaper } from 'lucide-react';
import { enterGroup } from '../../src/enterGroup';

export type Settings = { groups: boolean };
const projects = [
  { id: 'atlas', label: 'Field atlas', group: 'Editions', icon: <Map size={17} />, proofs: ['Estuary foldout', 'Island index', 'Harbour inset', 'Contour key', 'Survey credits', 'Back cover'] },
  { id: 'reader', label: 'Winter reader', group: 'Editions', icon: <BookOpen size={17} />, proofs: ['Chapter opener', 'Poem sequence', 'Author portraits', 'Contents', 'Endnotes', 'Colophon'] },
  { id: 'journal', label: 'Press journal', group: 'Periodicals', icon: <Newspaper size={17} />, proofs: ['Cover story', 'Letters page', 'Interview spread', 'Masthead', 'Photo essay', 'Next issue'] },
  { id: 'swatch', label: 'Colour studies', group: 'Periodicals', icon: <Layers3 size={17} />, proofs: ['Warm greys', 'Blue overprint', 'Ink density', 'Separation plate', 'Paper samples', 'Spot colours'] },
] as const;

const assignees = ['Mira Chen', 'Leo Grant', 'Imani Cole'];
const options = assignees.map(label => ({ label, value: label }));

export default function Example({ groups }: Settings) {
  const [project, setProject] = useState<typeof projects[number]>(projects[0]);
  const [query, setQuery] = useState('');
  const [approved, setApproved] = useState<string[]>([]);
  const [revisions, setRevisions] = useState<Record<string, File | null>>({});
  const [proof, setProof] = useState('');
  const [open, setOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const [assignee, setAssignee] = useState<string | null>(null);
  const [filters, setFilters] = useState(false);
  const visible = project.proofs.map((name, index) => ({ name, owner: assignees[index % assignees.length] }))
    .filter(({ name, owner }) => (!assignee || owner === assignee) && name.toLowerCase().includes(query.toLowerCase()));
  return <div className="navigation-scene"><AdaptiveNavigation title={project.label} label="Projects" narrow="drawer"
    items={projects.map(item => ({ ...item, group: groups ? item.group : undefined }))} activeId={project.id}
    onNavigate={id => {
      const next = projects.find(item => item.id === id);
      if (next) { setProject(next); setQuery(''); }
    }} actions={<><SearchField mode="expandable" label="Find a proof" value={query} onChange={setQuery} />
      <Popover title="Filter proofs" description="Show proofs assigned to a reviewer." open={filters} onOpenChange={setFilters}
        trigger={<Button label="Filters" aria-pressed={Boolean(assignee)} />}>
        <Combobox label="Assignee" options={options} value={assignee} onChange={setAssignee} placeholder="All reviewers" />
        <Button label="Clear filter" disabled={!assignee} onClick={() => setAssignee(null)} />
      </Popover></>}>
    <div className="scene-content"><h3 tabIndex={-1} ref={heading}>Proof desk</h3>
      {visible.length ? <ul className="example-rows" key={project.id} ref={enterGroup} data-searching={query ? '' : undefined}>
        {visible.map(({ name, owner }) => <li key={name}><ListTile mode="action" popup="dialog" title={name}
          description={(approved.includes(name) ? 'Approved for press' : 'Awaiting review') + ' · ' + owner} leading={<Layers3 size={19} />}
          onPress={() => { setProof(name); setOpen(true); }} /></li>)}
      </ul> : <EmptyState title="No matching proofs" description="Change the title search or reviewer filter." />}
    </div>
  </AdaptiveNavigation>
    <AdaptiveDialog open={open} onOpenChange={setOpen} title={proof} description={project.label + ' · Production review'} returnFocus={heading}
      footer={<Button label={approved.includes(proof) ? 'Reopen review' : 'Approve proof'} variant="solid" onClick={() => {
        setApproved(prev => prev.includes(proof) ? prev.filter(name => name !== proof) : [...prev, proof]); setOpen(false);
      }} />}>
      <Breadcrumbs label="Project path" ancestors={[{ label: project.label, onSelect: () => setOpen(false) }]} current={proof} />
      <p className="proof-review-note">Review the trim, ink coverage and page order before releasing this proof to press.</p>
      <FilePicker key={proof} label="Revised proof" accept=".pdf,.png" maxBytes={5 * 1024 * 1024}
        value={revisions[proof] ?? null} onChange={file => setRevisions(current => ({ ...current, [proof]: file }))} />
    </AdaptiveDialog>
  </div>;
}
