// GitHub Pages serves 404.html for unknown addresses: use our own 404 page.
import { copyFileSync, existsSync } from 'node:fs';

if (!existsSync('out/404/index.html')) throw new Error('out/404/index.html is missing');
copyFileSync('out/404/index.html', 'out/404.html');
console.log('404.html ready.');
