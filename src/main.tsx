import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@/styles/globals.css';
import '@/styles/hero.css';
import '@/styles/sections.css';
import '@/styles/project-archive.css';
import '@/styles/dialogs.css';
import App from '@/App';

const root = document.getElementById('root');
if (!root) throw new Error('Portfolio root is missing.');
const portfolio = <StrictMode><App /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, portfolio);
else createRoot(root).render(portfolio);
