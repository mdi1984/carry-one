import { mkdirSync, copyFileSync, readdirSync } from 'node:fs';
mkdirSync('public', {recursive:true});
if (readdirSync('public').some(name => name !== 'index.html')) {
  throw new Error('Unexpected public files. Only the game should be deployed.');
}
copyFileSync('carry-one.html', 'public/index.html');
