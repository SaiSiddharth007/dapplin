import { render } from 'preact';
import './style.css';
import { App } from './app';
import { wake } from './core/audio';

document.addEventListener('pointerdown', wake, { passive: true });
addEventListener('vite:preloadError', () => { if (!sessionStorage.getItem('dapplin.fresh')) { sessionStorage.setItem('dapplin.fresh', '1'); location.reload(); } });
document.addEventListener('contextmenu', e => { if ((e.target as HTMLElement).closest('.app')) e.preventDefault(); });
const root = document.getElementById('app')!; root.textContent = ''; render(<App />, root);
if ('serviceWorker' in navigator && import.meta.env.PROD) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
const net = () => document.body.classList.toggle('offline', !navigator.onLine); addEventListener('online', net); addEventListener('offline', net); net();
