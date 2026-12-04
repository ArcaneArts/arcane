import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './theme.css';
import '@arcanearts/react/styles.css';
import './tome.css';
import App from './App';

const root = document.getElementById('root');
if (root) createRoot(root).render(<StrictMode><App /></StrictMode>);
