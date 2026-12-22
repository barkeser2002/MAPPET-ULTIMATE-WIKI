// Hangi dersler seslendirilecek? ders/hazir.json sırasıyla bakar: metni, son yayından beri değişmemiş ders atlanır.
//   node ses/plan.mjs [slug...]          seslendirilecekleri JSON dizisi olarak yazar (slug verilirse yalnız onlar, değişmemiş olsa da)
//   node ses/plan.mjs --topla <klasör> [dosya]   klasördeki ders-<slug> paketlerini bootcamp/anlatim altına koyar; sırada bir ders eksikse orada durur
//                                        ve arkasında bekleyen paket varsa eksik dersin adını üçüncü yoldaki dosyaya yazar
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {cpSync, existsSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const K = resolve(dirname(fileURLToPath(import.meta.url)), '..'), C = resolve(K, '../../bootcamp/anlatim'), a = process.argv.slice(2);
const hazir = JSON.parse(readFileSync(resolve(K, 'ders/hazir.json'), 'utf8')), yayin = (s) => { try { return JSON.parse(readFileSync(`${C}/${s}.json`, 'utf8')); } catch { return null; } };
const sesli = (d) => !!d && [...(d.akis ?? []), ...Object.values(d.tepki ?? {})].some((x) => x.ses);

if (a[0] === '--topla') {
  const konan = []; let eksik = '';
  for (const s of hazir) {
    const p = resolve(a[1], `ders-${s}`);
    if (eksik) { if (existsSync(`${p}/${s}.json`)) { if (a[2]) writeFileSync(a[2], eksik); break; } continue; }
    if (existsSync(`${p}/${s}.json`) && !existsSync(resolve(a[1], `kondu-${s}`))) { rmSync(`${C}/${s}`, {recursive: true, force: true}); cpSync(p, C, {recursive: true}); konan.push(s); }
    else if (!sesli(yayin(s))) { console.error(`${s} henüz yok, sonraki dersler onu bekliyor`); eksik = s; }
  }
  console.log(konan.join(' '));
} else {
  const l = a.length ? a : hazir;
  execFileSync('node', ['yap.mjs', '--metin', '--yalniz-ders', ...l], {cwd: K, stdio: ['ignore', 'ignore', 'inherit']});
  const oz = (s) => createHash('sha1').update(readFileSync(`${K}/.gecici/${s}.json`)).digest('hex').slice(0, 12);
  console.log(JSON.stringify(a.length ? l : l.filter((s) => { const d = yayin(s); return !sesli(d) || d.oz !== oz(s); })));
}
