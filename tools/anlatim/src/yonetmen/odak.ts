import {KOD, YAZI} from '../tema';
import {baslikBol, FPS} from '../zamanlama';

/** Telefonda (dik ekran) canlandırma bütün genişliğiyle okunmaz. Kamera o an anlatılan parçaya yaklaşır: [kare, orta x, orta y, görünen genişlik] */
export type Odak = [number, number, number, number];
let olcer: CanvasRenderingContext2D | null | undefined;
/** Yazının tuvalde kapladığı genişlik */
const gen = (yazi: string, punto: number, aralik = 0, tur = YAZI) => {
  olcer ??= document.createElement('canvas').getContext('2d'); if (!olcer) return yazi.length * punto * 0.6;
  olcer.font = `700 ${punto}px ${tur}`; return olcer.measureText(yazi).width + yazi.length * aralik;
};
const kutu = (k: any): [number, number, number, number] | null => {
  switch (k.t) {
    case 'maddeler': return [k.x ?? 200, k.y ?? 200, k.w ?? 1500, 170 + (k.maddeler?.length ?? 3) * ((k.punto ?? 70) * 1.75)];
    case 'kagit': return [k.x, k.y, k.w ?? 740, 180 + (k.isler?.length ?? 3) * 92];
    case 'tepki': case 'oyun': return [k.x ?? 0, k.y ?? 0, k.w ?? 1920, k.h ?? 1080];
    case 'editor': return [k.x ?? 0, k.y ?? 0, Math.min(k.w ?? 1500, 1090), k.h ?? 700];
    case 'duzelt': return [k.x, k.y, k.w ?? 1500, 290];
    case 'parcali': return [k.x ?? 210, (k.y ?? 170) - 40, k.w ?? 1500, 420];
    case 'ders': { const l = baslikBol(k.baslik); return [(k.x ?? 110) - 20, (k.y ?? 300) - 20, Math.max(860, Math.max(...l.map((x) => gen(x, 142, -2))) + 40), 110 + l.length * 154]; }
    case 'buyuk': { const p = k.punto ?? 120, g = Math.min(k.w ?? 1800, gen(String(k.yazi), p, k.kod ? 0 : -p * 0.018, k.kod ? KOD : YAZI) + 80), x = (k.x ?? 0) + ((k.w ?? 1920) - g) / 2; return [x, (k.y ?? 400) - 20, g, p * 1.4 + (k.alt ? 110 : 40)]; }
    case 'kod': { const p = k.punto ?? 54, g = Math.max(...k.satirlar.map((x: string) => x.length)) * p * 0.6 + p * 1.6; return [k.x, k.y, k.w ? Math.min(k.w, g) : g, k.satirlar.length * p * 1.5 + p]; }
    case 'kutu': return [k.x - 40, k.y - 140, (k.boy ?? 340) + 80, (k.boy ?? 340) + 260];
    case 'etiket': { const g = String(k.yazi).length * (k.punto ?? 48) * 0.56 + 60; return [k.x - g / 2, k.y - 60, g, 260]; }
    case 'tus': return [k.x - 260, k.y - 200, 520, 480];
    default: return null;
  }
};
const ani = (k: any): number => { const l = [k.goster, k.gir, k.an, k.ac].filter((x) => typeof x === 'number'); return l.length ? Math.max(0, Math.min(...(l as number[]))) : 0; };
export const odaklar = (g: any[], sure: number, /** görünen yükseklik / genişlik */ oran = 1): Odak[] => {
  const l: (Odak | [number, number, number, number, number])[] = [], panel = g.find((k) => k.t === 'panel');
  // Ad sorulan pencere açıkken ortası görünsün
  const pencere = (f: number) => panel?.ekle && f > panel.ekle[0] - 2 && f < panel.ekle[2];
  g.forEach((k) => {
    if (k.t === 'panel') { l.push([Math.max(0, (k.ac ?? 0) as number), 960, 540, 1500]); return; }
    if (k.t === 'fare' && panel) { k.duraklar.forEach(([f, x, y]: number[], i: number) => { if (i) l.push([Math.max(0, f - 26), pencere(f) ? 960 : Math.max(560, Math.min(1360, x)), Math.max(330, Math.min(760, y)), 1000]); }); return; }
    // Bir resmin altındaki küçük yazı: resimle birlikte zaten görünüyor
    if (k.t === 'buyuk' && (k.w ?? 1920) < 800 && g.some((q) => q.t === 'oyun' && q.x === k.x)) return;
    const b = kutu(k); if (!b || k.t === 'oyun' && g.some((q) => q.t !== 'oyun' && q.t !== 'fare' && q.t !== 'buyuk') && (k.w ?? 1920) >= 1900) return;
    const a = ani(k); if (a < sure) l.push([a, b[0] + b[2] / 2, b[1] + b[3] / 2, Math.max(620, b[2] + 90), b[3] / 2]);
  });
  l.sort((a, b) => a[0] - b[0]);
  // Aynı anda ya da peş peşe hızla gelenler birlikte görünsün
  const t: [number, number, number, number, number][] = [];
  for (const o of l) {
    const s = t[t.length - 1];
    if (s && o[0] - s[0] < FPS * 0.8) { const x0 = Math.min(s[1] - s[3] / 2, o[1] - o[3] / 2), x1 = Math.max(s[1] + s[3] / 2, o[1] + o[3] / 2); const q = o[4] ?? 0, y0 = Math.min(s[2] - s[4], o[2] - q), y1 = Math.max(s[2] + s[4], o[2] + q); t[t.length - 1] = [s[0], (x0 + x1) / 2, (y0 + y1) / 2, Math.min(1920, x1 - x0), (y1 - y0) / 2]; } else t.push([o[0], o[1], o[2], o[3], o[4] ?? 0]);
  }
  if (!t.length) t.push([0, 960, 540, 1920, 540]);
  t[0][0] = 0;
  // Ekranda duran büyük bir yazı ya da kod kameranın içine giriyorsa ucu kesilmesin, sığıyorsa bütünüyle görünsün
  const yazilar = g.filter((k) => k.t === 'kod' || k.t === 'buyuk' && (k.w ?? 1920) >= 800).map((k) => ({b: kutu(k)!, an: ani(k), son: typeof k.son === 'number' ? k.son : sure}));
  return t.map(([a, x, y, w]) => {
    for (const {b, an, son} of yazilar) {
      const yari = w * oran / 2; if (an > a + 10 || son < a + FPS * 0.8 || b[1] + b[3] < y - yari || b[1] > y + yari) continue;
      const x0 = Math.min(x - w / 2, b[0]), x1 = Math.max(x + w / 2, b[0] + b[2]); if (x1 - x0 > w + 1 && x1 - x0 <= 1500) { x = (x0 + x1) / 2; w = x1 - x0; }
    }
    return [a, x, y, w];
  });
};
