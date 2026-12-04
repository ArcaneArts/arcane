import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ActionButton, FormField, Section } from '@arcanearts/react';

type Draft = { title: string; notes: string; print: { includeCover: boolean } };
export type Settings = { review: boolean; requireNotes: boolean };

export default function Example({ review, requireNotes }: Settings) {
  const [draft, setDraft] = useState<Draft>({ title: '', notes: '', print: { includeCover: true } });
  const [stage, setStage] = useState<'edit' | 'review'>('edit');
  const [saved, setSaved] = useState<Draft>();
  const [attempted, setAttempted] = useState(false);
  const titleError = !draft.title.trim() ? 'Enter an edition title.' : undefined;
  const notesError = requireNotes && !draft.notes.trim() ? 'Add a proof note.' : undefined;
  const reviewing = review && stage === 'review' && !titleError && !notesError;
  const form = useRef<HTMLFormElement>(null);
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const wasReviewing = useRef(false);

  useEffect(() => {
    if (reviewing) stageHeading.current?.focus();
    else if (wasReviewing.current) {
      const title = form.current?.elements.namedItem('title');
      if (title instanceof HTMLElement) title.focus();
    }
    wasReviewing.current = reviewing;
  }, [reviewing]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (titleError || notesError) {
      const field = event.currentTarget.elements.namedItem(titleError ? 'title' : 'notes');
      if (field instanceof HTMLElement) field.focus();
    } else if (review && !reviewing) {
      setStage('review');
    } else {
      setSaved(draft);
      setStage('edit');
      setAttempted(false);
    }
  }

  return <form ref={form} className="input-example" noValidate onSubmit={submit} aria-label="Edition setup">
    <Section title="Edition setup">
      {reviewing ? <div className="edition-form-fields">
        <h4 ref={stageHeading} tabIndex={-1}>Review edition</h4>
        <dl><dt>Title</dt><dd>{draft.title}</dd><dt>Proof note</dt><dd>{draft.notes || 'None'}</dd>
          <dt>Cover</dt><dd>{draft.print.includeCover ? 'Included' : 'Not included'}</dd></dl>
      </div> : <div className="edition-form-fields">
        <FormField kind="text" label="Edition title" name="title" value={draft.title} required
          error={attempted ? titleError : undefined} onChange={title => setDraft(current => ({ ...current, title }))} />
        <FormField kind="textarea" label="Proof note" name="notes" value={draft.notes} required={requireNotes}
          error={attempted ? notesError : undefined} onChange={notes => setDraft(current => ({ ...current, notes }))} />
        <FormField kind="switch" label="Include a cover" name="print.includeCover" value={draft.print.includeCover}
          onChange={includeCover => setDraft(current => ({ ...current, print: { includeCover } }))} />
      </div>}
      <div className="edition-form-actions">
        {reviewing && <ActionButton label="Back" onClick={() => setStage('edit')} />}
        <ActionButton type="submit" label={review && !reviewing ? 'Review' : 'Save edition'} variant="solid" />
      </div>
      <output>{saved ? `Saved ${saved.title}` : 'No edition saved'}</output>
    </Section>
  </form>;
}
