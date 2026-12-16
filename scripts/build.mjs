// Build script: `npm run build` (production), `--watch`, `--dev` (unminified, inline sourcemap),
// `--harness` (dev preview bundle used by dev/index.html and the visual tests).
import { build, context } from 'esbuild';
import { readFileSync } from 'node:fs';

const args = new Set(process.argv.slice(2));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const common = {
  bundle: true,
  format: 'esm',
  target: 'es2021',
  legalComments: 'none',
  logLevel: 'info',
  define: { __VERSION__: JSON.stringify(pkg.version) },
};

const card = {
  ...common,
  entryPoints: ['src/climate-arc-card.ts'],
  outfile: 'dist/climate-arc-card.js',
  minify: !args.has('--dev'),
  sourcemap: args.has('--dev') ? 'inline' : false,
};

const harness = {
  ...common,
  entryPoints: ['dev/harness.ts'],
  outdir: 'dev/dist',
  sourcemap: 'inline',
  loader: { '.woff2': 'file', '.woff': 'file' },
  assetNames: 'fonts/[name]',
};

const opts = args.has('--harness') ? harness : card;

if (args.has('--watch')) {
  const ctx = await context(opts);
  await ctx.watch();
  console.log('watching…');
} else {
  await build(opts);
}
