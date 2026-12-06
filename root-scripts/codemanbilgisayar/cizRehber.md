# codemanbilgisayar.js — cizRehber() (satır 2262)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizRehber-2.md)

```javascript
function cizRehber(A, p, st, L, t, x, y, w, h) {
    A.yr(x, y, w, h, t.pan2);
    var ay = ayarlarAl(p);
    A.i("bubble", x + 11, y + 10, t.vurgu2);
    A.t("Rehber", x + 20, y + 6, t.yazi, 0);
    var aw = Math.min(150, w - 90);
    A.alan(x + w - aw - 5, y + 3, aw, 15, t);
    if (!st.rara) A.i("search", x + w - 14, y + 10, alfa(t.soluk, 0x88));
    A.tb("tb_rara", x + w - aw - 3, y + 3, aw - 16, 15);
    var q = lk(trim(st.rara));
    var liste = rehberListe(), out = [];
    for (var i = 0; i < liste.length; i++) {
        var e = liste[i];
        if (q && e.l.indexOf(q) < 0) continue;
        e.cevrim = cevrimiciMi(e.ad);
        e.fav = favoriMi(ay, e.l);
        e.engel = engelliMi(ay, e.l);
        out.push(e);
    }
    out.sort(function (a, b) {
        if (a.fav !== b.fav) return a.fav ? -1 : 1;
        if (a.cevrim !== b.cevrim) return a.cevrim ? -1 : 1;
        return b.son - a.son;
    });
    var ly = y + 22, S = L.SATIR, lh = h - 22 - 18;
    var per = Math.max(1, Math.floor(lh / S));
    var maxS = Math.max(0, Math.ceil(out.length / per) - 1);
    var sayfa = Math.min(st.rsayfa || 0, maxS);
    if (!out.length) A.t(q ? "Eslesen oyuncu yok." : "Rehber bos.", x + w / 2, ly + 20, t.soluk, 0.5);
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= out.length) break;
        var o = out[idx], yy = ly + j * S;
        if (j % 2) A.r(x + 2, yy, w - 4, S - 1, 0x0affffff);
        avatar(A, x + 5, yy + 3, S - 7, o.ad);
        if (o.cevrim) { A.r(x + S - 5, yy + S - 8, 5, 5, t.pan2); A.r(x + S - 4, yy + S - 7, 3, 3, t.iyi); }
        var bx = x + w - 4;
        var bw = 18;
```
