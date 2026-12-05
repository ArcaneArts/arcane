import type { Project, Reviewer } from './Example';

export const reviewers: Reviewer[] = [
  { id: 'mira', name: 'Mira Chen' }, { id: 'leo', name: 'Leo Grant' }, { id: 'imani', name: 'Imani Cole' },
];

export const projects: Project[] = [
  { id: 'atlas', label: 'Field atlas', group: 'Editions', proofs: [
    { id: 'atlas-01', title: 'Estuary foldout', ownerId: 'mira' },
    { id: 'atlas-02', title: 'Island index', ownerId: 'leo' },
    { id: 'atlas-03', title: 'Harbour inset', ownerId: 'imani' },
    { id: 'atlas-04', title: 'Contour key', ownerId: 'mira' },
    { id: 'atlas-05', title: 'Survey credits', ownerId: 'leo' },
    { id: 'atlas-06', title: 'Back cover', ownerId: 'imani' },
  ] },
  { id: 'reader', label: 'Winter reader', group: 'Editions', proofs: [
    { id: 'reader-01', title: 'Chapter opener', ownerId: 'mira' },
    { id: 'reader-02', title: 'Poem sequence', ownerId: 'leo' },
    { id: 'reader-03', title: 'Author portraits', ownerId: 'imani' },
    { id: 'reader-04', title: 'Contents', ownerId: 'mira' },
    { id: 'reader-05', title: 'Endnotes', ownerId: 'leo' },
    { id: 'reader-06', title: 'Colophon', ownerId: 'imani' },
  ] },
  { id: 'journal', label: 'Press journal', group: 'Periodicals', proofs: [
    { id: 'journal-01', title: 'Cover story', ownerId: 'mira' },
    { id: 'journal-02', title: 'Letters page', ownerId: 'leo' },
    { id: 'journal-03', title: 'Interview spread', ownerId: 'imani' },
    { id: 'journal-04', title: 'Masthead', ownerId: 'mira' },
    { id: 'journal-05', title: 'Photo essay', ownerId: 'leo' },
    { id: 'journal-06', title: 'Next issue', ownerId: 'imani' },
  ] },
  { id: 'swatch', label: 'Colour studies', group: 'Periodicals', proofs: [
    { id: 'swatch-01', title: 'Warm greys', ownerId: 'mira' },
    { id: 'swatch-02', title: 'Blue overprint', ownerId: 'leo' },
    { id: 'swatch-03', title: 'Ink density', ownerId: 'imani' },
    { id: 'swatch-04', title: 'Separation plate', ownerId: 'mira' },
    { id: 'swatch-05', title: 'Paper samples', ownerId: 'leo' },
    { id: 'swatch-06', title: 'Spot colours', ownerId: 'imani' },
  ] },
];
