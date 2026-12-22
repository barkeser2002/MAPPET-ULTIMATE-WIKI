import {readFileSync} from 'node:fs';
import {efektler} from './efekt';
import {coz, Sahne} from './zamanlama';

/** Canlandırmaların ses anlarını çıkarır, zaman yazımlarını denetler. ses/paket.py kullanır. */
const v: {sahneler: Sahne[]; isler?: unknown[][]} = JSON.parse(readFileSync(process.argv[2], 'utf8'));
v.isler?.forEach((l, i) => coz(l, v.sahneler[i]));
process.stdout.write(JSON.stringify({efekt: v.sahneler.flatMap((s, i) => efektler(s, i === 0).map(([k, ...r]) => [k + s.bas, ...r])).sort((a, b) => (a[0] as number) - (b[0] as number))}));
