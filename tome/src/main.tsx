import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './theme.css';
import '@arcanearts/react/styles.css';
import './tome.css';
import App from './App';
import { startAgentBridge } from './agent';

const unregister = startAgentBridge();
if (import.meta.hot) import.meta.hot.dispose(unregister);

const root = document.getElementById('root');
if (root) createRoot(root).render(<StrictMode><App /></StrictMode>);
