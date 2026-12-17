import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const portraitPath = path.join(rootDir, 'public', 'portrait.jpg');
const portraitBase64 = fs.readFileSync(portraitPath).toString('base64');
const portraitDataUri = `data:image/jpeg;base64,${portraitBase64}`;

const result = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'automatic',
  minify: true,
  outdir: path.join(rootDir, 'dist-single'),
  tsconfigRaw: JSON.stringify({
    compilerOptions: {
      jsx: 'react-jsx',
      target: 'ES2022',
      moduleResolution: 'bundler',
    },
  }),
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

const jsFile = result.outputFiles.find((f) => f.path.endsWith('.js'));
const cssFile = result.outputFiles.find((f) => f.path.endsWith('.css'));

if (!jsFile || !cssFile) {
  throw new Error('Expected both JS and CSS outputs from esbuild');
}

const safeJs = jsFile.text
  .replaceAll('"portrait.jpg"', JSON.stringify(portraitDataUri))
  .replaceAll("'portrait.jpg'", JSON.stringify(portraitDataUri))
  .replace(/<\/script/gi, '<\\/script');

const safeCss = cssFile.text.replace(/<\/style/gi, '<\\/style');

const htmlTemplate = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const singleHtml = htmlTemplate
  .replace(
    '<link rel="icon" type="image/jpeg" href="portrait.jpg" />',
    () => `<link rel="icon" type="image/jpeg" href="${portraitDataUri}" />`
  )
  .replace(
    '</head>',
    () => `  <style>${safeCss}</style>\n  </head>`
  )
  .replace(
    '<script type="module" src="/src/main.tsx"></script>',
    () => `<script>${safeJs}</script>`
  );

const outputPath = path.join(rootDir, 'siddharth-portfolio.html');
fs.writeFileSync(outputPath, singleHtml, 'utf8');

const sizeKb = (Buffer.byteLength(singleHtml, 'utf8') / 1024).toFixed(1);
console.log(`Built standalone HTML: ${outputPath} (${sizeKb} kB)`);
