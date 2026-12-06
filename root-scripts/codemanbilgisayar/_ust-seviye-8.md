# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 8/12 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
    this.n++;
    return this.g ? this.g.text(s, R(x), R(y), ii(c), ax || 0, 0) : null;
};
// genislige gore kisaltilmis metin
K.tk = function (s, x, y, px, c, ax) { return this.t(kes(s, px), x, y, c, ax); };
K.i = function (ad, x, y, c) {
    this.n++;
    return this.g ? this.g.icon(String(ad), R(x), R(y), ii(c === undefined ? 0xffffffff : c), 0.5, 0.5) : null;
};
K.hov = function (x, y, w, h, c) {
    if (w <= 0 || h <= 0 || !this.g) return;
    this.n++;
    try { this.g.rect(R(x), R(y), R(w), R(h), ii(c === undefined ? 0x1effffff : c)).hoverOnly(); } catch (e) {}
};
K.hit = function (x, y, w, h, act) { if (act) this.hits.push([R(x), R(y), R(w), R(h), String(act)]); };
K.sh = function (x, y, w, h, off) {
    this.n++;
    if (this.g) { try { this.g.shadow(R(x), R(y), R(w), R(h), ii(0x88000000), 0, off || 6); } catch (e) {} }
};
// yuvarlak koseli dikdortgen (1px yaricap)
K.yr = function (x, y, w, h, c) {
    if (w < 3 || h < 3) { this.r(x, y, w, h, c); return; }
    this.r(x + 1, y, w - 2, h, c);
    this.r(x, y + 1, 1, h - 2, c);
    this.r(x + w - 1, y + 1, 1, h - 2, c);
};
K.cerceve = function (x, y, w, h, c) {
    this.r(x + 1, y, w - 2, 1, c); this.r(x + 1, y + h - 1, w - 2, 1, c);
    this.r(x, y + 1, 1, h - 2, c); this.r(x + w - 1, y + 1, 1, h - 2, c);
};
// kart: dolgu + ince kenar + ust parlama
K.kart = function (x, y, w, h, t, dolgu) {
    this.yr(x, y, w, h, t.cizgi);
    this.yr(x + 1, y + 1, w - 2, h - 2, dolgu === undefined ? t.pan2 : dolgu);
    this.r(x + 2, y + 1, w - 4, 1, alfa(0xffffff, 0x10));
};
K.ayrac = function (x, y, w, t) { this.r(x, y, w, 1, t.cizgi); };
K.rozet = function (x, y, s, bg) {
    s = String(s);
    var w = Math.max(9, gen(s) + 4);
    this.yr(x - w, y, w, 9, bg === undefined ? 0xffef4444 : bg);
```
