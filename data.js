import { CONFIG } from './config.js';
export const DEMO = !CONFIG.firebase?.apiKey || CONFIG.firebase.apiKey.startsWith('YOUR');
export const { api } = DEMO ? await import('./backend-demo.js') : await import('./backend-firebase.js');
