import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './theme.css';
import '@arcanearts/react/styles.css';
import './tome.css';
import App from './App';
import { createAgent, registerTools, type AgentAction } from '@ui-sdk/react/agent';

function allowSearch(step: AgentAction) {
  return !step.confirm && step.component === 'input' &&
    (step.label === 'Search components' || step.label === 'Search screens') &&
    (step.action === 'setValue' || step.action === 'clear') && !document.querySelector('[aria-modal="true"], .playground-dialog');
}

const agent = createAgent({ allow: allowSearch });
const unregister = registerTools(agent, { allow: allowSearch });
if (import.meta.hot) import.meta.hot.dispose(unregister);

const root = document.getElementById('root');
if (root) createRoot(root).render(<StrictMode><App /></StrictMode>);
