import { createRoot } from 'react-dom/client';
import '@arcanearts/react/styles.css';
import './app.css';
import ReviewQueue from './Example';
import { projects, reviewers } from './projects';

createRoot(document.getElementById('root')!).render(<ReviewQueue projects={projects} reviewers={reviewers} />);
