import { useRef, useState } from 'react';
import { AdaptiveDialog, AdaptiveNavigation, Avatar, Badge, Breadcrumbs, Button, Combobox, EmptyState, FilePicker, ListTile, Popover, SearchField } from '@arcanearts/react';
import { enterGroup } from '@arcanearts/react/motion';
import { Layers3 } from 'lucide-react';
import './review-queue.css';

export type Reviewer = { id: string; name: string };
export type Proof = { id: string; title: string; ownerId: string };
export type Project = { id: string; label: string; group?: string; proofs: readonly Proof[] };

type ReviewQueueProps = {
  projects: readonly Project[];
  reviewers: readonly Reviewer[];
  groups?: boolean;
  projectIcon?: (id: string) => React.ReactNode;
};

export default function ReviewQueue({ projects, reviewers, groups = true, projectIcon }: ReviewQueueProps) {
  const [projectId, setProjectId] = useState(projects[0]?.id);
  const [query, setQuery] = useState('');
  const [ownerId, setOwnerId] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [proofId, setProofId] = useState<string | null>(null);
  const [approved, setApproved] = useState<ReadonlySet<string>>(new Set());
  const [revisions, setRevisions] = useState<ReadonlyMap<string, File>>(new Map());
  const heading = useRef<HTMLHeadingElement>(null);
  const project = projects.find(item => item.id === projectId) ?? projects[0];
  if (!project) return <EmptyState title="No projects" description="Add a project to start reviewing proofs." />;

  const proof = project.proofs.find(item => item.id === proofId);
  const options = reviewers.map(({ id, name }) => ({ value: id, label: name }));
  const visible = project.proofs.filter(item => (!ownerId || item.ownerId === ownerId) &&
    item.title.toLowerCase().includes(query.trim().toLowerCase()));

  return <div className="review-queue"><AdaptiveNavigation title={project.label} label="Projects" narrow="drawer"
    items={projects.map(item => ({ id: item.id, label: item.label, group: groups ? item.group : undefined,
      icon: projectIcon?.(item.id) ?? <Layers3 size={17} /> }))} activeId={project.id}
    onNavigate={id => { setProjectId(id); setQuery(''); setProofId(null); }}
    actions={<><SearchField mode="expandable" label="Find a proof" value={query} onChange={setQuery} />
      <Popover title="Filter proofs" description="Show proofs assigned to a reviewer." open={filtersOpen} onOpenChange={setFiltersOpen}
        trigger={<Button label="Filters" aria-pressed={Boolean(ownerId)} />}>
        <Combobox label="Assignee" options={options} value={ownerId} onChange={setOwnerId} placeholder="All reviewers" />
        <Button label="Clear filter" disabled={!ownerId} onClick={() => setOwnerId(null)} />
      </Popover></>}>
    <div className="review-desk"><h3 tabIndex={-1} ref={heading}>Proof desk</h3>
      {visible.length ? <ul aria-label="Proofs" key={project.id} ref={enterGroup} data-searching={query || ownerId ? '' : undefined}>
        {visible.map(item => {
          const owner = reviewers.find(person => person.id === item.ownerId)?.name ?? 'Unassigned';
          const ready = approved.has(item.id);
          return <li key={item.id}><ListTile mode="action" popup="dialog" title={item.title} description={owner}
            leading={<Avatar name={owner} decorative />} trailing={<Badge tone={ready ? 'accent' : 'neutral'}>{ready ? 'Approved for press' : 'Awaiting review'}</Badge>}
            onPress={() => setProofId(item.id)} /></li>;
        })}
      </ul> : <EmptyState title="No matching proofs" description="Change the title search or reviewer filter." />}
    </div>
  </AdaptiveNavigation>
    {proof && <AdaptiveDialog open onOpenChange={open => { if (!open) setProofId(null); }} title={proof.title}
      description={project.label + ' · Production review'} returnFocus={heading}
      footer={<Button label={approved.has(proof.id) ? 'Reopen review' : 'Approve proof'} variant="solid" onClick={() => {
        setApproved(current => {
          const next = new Set(current);
          if (next.has(proof.id)) next.delete(proof.id); else next.add(proof.id);
          return next;
        });
        setProofId(null);
      }} />}>
      <Breadcrumbs label="Project path" ancestors={[{ label: project.label, onSelect: () => setProofId(null) }]} current={proof.title} />
      <p className="review-note">Review the trim, ink coverage and page order before releasing this proof to press.</p>
      <FilePicker key={proof.id} label="Revised proof" accept=".pdf,.png" maxBytes={5 * 1024 * 1024}
        value={revisions.get(proof.id) ?? null} onChange={file => setRevisions(current => {
          const next = new Map(current);
          if (file) next.set(proof.id, file); else next.delete(proof.id);
          return next;
        })} />
    </AdaptiveDialog>}
  </div>;
}
