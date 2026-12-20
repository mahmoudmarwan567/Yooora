// Copies public/ → dist/ (the folder GitHub Pages deploys).
import { cpSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
console.log('Built → dist/');
