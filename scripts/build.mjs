import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import { compile } from 'sass';
await mkdir('dist', { recursive: true });
await copyFile('src/index.js', 'dist/index.js');
await writeFile('dist/styles.css', compile('src/styles/index.scss', { style: 'expanded' }).css);
console.log('Built dist/index.js and dist/styles.css');
