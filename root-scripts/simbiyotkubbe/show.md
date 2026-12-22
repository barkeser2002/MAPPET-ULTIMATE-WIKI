# simbiyotkubbe.js — show() (satır 1045)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](show-2.md)

```javascript
function show(c, p, nav)
{
    var st = ST(c);
    var ayar = ayarOku(st);
    var faz = aktifMi(st) ? num(st, "kb.faz", 1) : 0;
    var izin = yetkili(p);
    var now = simdi();
    var S = new Shell(c, p);
    var g = S.bg;

    // --- \u00e7er\u00e7eve
    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 40, W, H - 40, TH.panel);
    g.grad(0, 0, W, 38, 0x2e1065, 0x0b0516);
    g.grad(0, 38, W / 2, 2, TH.deep, TH.violet);
    g.grad(W / 2, 38, W / 2, 2, TH.violet, TH.cyan);

    g.text("\u2620 S\u0130MB\u0130YOT KUBBE", 14, 9, 0xffffff, 0);
    g.text("Kozmik Karartma G\u00fcc\u00fc", 14, 23, TH.dim, 0);

    var renk = [TH.dim, TH.orange, TH.violet, TH.cyan][faz];

    g.pill(W - 14, 13, FAZ_ADI[faz], renk, 1);

    g.rect(0, H - 20, W, 20, 0x09050f);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    // --- sol: sahne + ana d\u00fc\u011fme
    var kaps = faz === 0 ? 0 : (faz === 1 ? clamp((now - num(st, "kb.ft", now)) / 1000 / AYAR.kararmaSn, 0.15, 0.95) : (faz === 2 ? 1 : clamp(1 - (now - num(st, "kb.ft", now)) / 1000 / AYAR.cozulmeSn, 0, 0.9)));

    sahne(S, 12, 50, 214, 168, kaps, faz);
```
