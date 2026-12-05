import { createRoot } from 'react-dom/client';
import { Button } from '@arcanearts/react';
import '@arcanearts/react/styles.css';
import './app.css';

createRoot(document.getElementById('root')!).render(<Button label="Review queue" />);
