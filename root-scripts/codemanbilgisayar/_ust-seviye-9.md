# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 9/12 · [önceki](_ust-seviye-8.md) · [sonraki](_ust-seviye-10.md)

```javascript
    this.t(s, x - w / 2, y + 1, 0xffffffff, 0.5);
    return w;
};
// buton. o: { tip: ana|ikincil|tehlike|hayalet|basari, ikon, aktif, kapali, renk }
K.btn = function (x, y, w, h, act, etiket, t, o) {
    o = o || {};
    var bg;
    if (o.renk !== undefined) bg = o.renk;
    else if (o.tip === "ana") bg = t.vurgu;
    else if (o.tip === "tehlike") bg = koyu(t.kotu, 0.15);
    else if (o.tip === "basari") bg = koyu(t.iyi, 0.3);
    else if (o.tip === "hayalet") bg = 0;
    else bg = t.pan3;
    if (o.aktif) bg = t.vurgu;
    if (o.kapali) bg = bg ? koyu(bg, 0.45) : 0;
    if (bg) {
        this.yr(x, y, w, h, bg);
        this.r(x + 1, y, w - 2, 1, acik(bg, 0.18));
        this.r(x + 1, y + h - 1, w - 2, 1, koyu(bg, 0.3));
    }
    var fg = o.kapali ? t.soluk : (o.fg !== undefined ? o.fg : (bg ? 0xffffffff : t.yazi));
    var ik = o.ikon;
    var ty = y + R((h - 7) / 2);
    if (ik && etiket) {
        var lw = Math.min(gen(etiket), w - 22);
        var top = 14 + lw;
        var sx = x + R((w - top) / 2);
        this.i(ik, sx + 6, y + h / 2, fg);
        this.tk(etiket, sx + 14, ty, w - 20, fg, 0);
    } else if (ik) {
        this.i(ik, x + w / 2, y + h / 2, fg);
    } else if (etiket) {
        this.tk(etiket, x + w / 2, ty, w - 4, fg, 0.5);
    }
    if (!o.kapali) {
        this.hov(x, y, w, h, bg ? 0x26ffffff : 0x1affffff);
        this.hit(x, y, w, h, act);
    }
};
// ikonlu satir ogesi (kenar cubugu)
K.ogeSatir = function (x, y, w, h, act, etiket, ikon, sayi, aktif, t, sayiRenk) {
    if (aktif) {
        this.yr(x, y, w, h, alfa(t.vurgu, 0x55));
        this.r(x, y + 2, 2, h - 4, t.vurgu2);
    }
    var ty = y + R((h - 7) / 2);
    var tx = x + 6;
```
