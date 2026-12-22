// Hepsini derler ve bootcamp/anlatim/ klasörüne koyar: node yap.mjs [--taslak] [ders...]
//   --yalniz-ders: yönetmeni yeniden derleme, yalnız ders dosyalarını işle
//   --taslak: ses yerine tahmini zaman, denemek için. Ders verilmezse ders/ içindekilerin hepsi.
// Ses işleri için Python: PYTHON=/yol/python (gerekenler ses/gerekenler.txt)
import {build} from 'esbuild';
import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';

const K = dirname(fileURLToPath(import.meta.url)), C = resolve(K, '../../bootcamp/anlatim'), G = resolve(K, '.gecici'); process.chdir(K);
const sec = process.argv.slice(2), taslak = sec.includes('--taslak'), ad = sec.filter((x) => !x.startsWith('--'));
const dersler = ad.length ? ad : readdirSync('ders').filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4));
mkdirSync(G, {recursive: true}); mkdirSync(C, {recursive: true});

if (!sec.includes('--yalniz-ders')) {
  execFileSync('npx', ['tsc', '--noEmit', '-p', '.'], {stdio: 'inherit'});
  const ortak = {bundle: true, jsx: 'automatic', define: {'process.env.NODE_ENV': '"production"'}, logLevel: 'error'};
  // yonetmen.js küçüktür; perde-*.js (Remotion) ders başlayınca iner
  for (const f of readdirSync(C)) if (/^(perde|chunk)-/.test(f)) rmSync(`${C}/${f}`);
  await build({...ortak, entryPoints: {yonetmen: 'src/yonetmen/index.ts'}, outdir: C, minify: true, splitting: true, chunkNames: '[name]-[hash]', format: 'esm', target: ['es2020', 'safari15'], loader: {'.css': 'text'}, legalComments: 'linked'});
  await build({...ortak, entryPoints: ['src/liste.ts'], outfile: `${G}/liste.mjs`, minify: true, platform: 'node', format: 'esm', banner: {js: "import {createRequire} from 'node:module';const require=createRequire(import.meta.url);"}});
  for (const f of readdirSync(C).filter((x) => x.endsWith('.js'))) { const b = readFileSync(`${C}/${f}`); console.log(f, Math.round(b.length / 1024), 'KB, gzip', Math.round(gzipSync(b).length / 1024), 'KB'); }
}

// Ders dosyası → .gecici/<slug>.json: seslendir.py ve paket.py bunu okur
const cumle = (c) => (Array.isArray(c) ? {m: c[0], ...(c[1] ? {o: c[1]} : {}), ...(c[2] ? {bekle: c[2]} : {})} : c);
for (const slug of dersler) {
  const d = (await import(pathToFileURL(resolve(`ders/${slug}.mjs`)))).default;
  const sahneler = [...(d.akis ?? []), ...Object.entries(d.tepki ?? {}).map(([ad, t]) => ({ad: `t:${ad}`, ...t}))].map(({c, ...x}) => ({...x, cumleler: c.map(cumle)}));
  writeFileSync(`${G}/${slug}.json`, JSON.stringify({slug, no: d.no, seviye: d.seviye, baslik: d.baslik, gorevler: d.gorevler, sahneler}, null, 1));
  if (!sec.includes('--metin')) execFileSync(process.env.PYTHON ?? 'python3', ['ses/paket.py', slug, ...(taslak ? ['--taslak'] : [])], {stdio: 'inherit'});
}
