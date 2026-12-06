# codemanbilgisayar.js — cizBildirimMerkezi() (satır 1761)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizBildirimMerkezi-2.md)

```javascript
function cizBildirimMerkezi(O, p, st, L, t) {
    var w = Math.min(230, L.W - 16), x = L.W - w - 6, y = L.TB + 4;
    var kutu = benimKutu(p);
    var ok = mailListe(kutu, "gelen", "", true);
    var hb = haberleriAl(), okunan = okunanHaberler(p), om = {};
    for (var i = 0; i < okunan.length; i++) om[okunan[i]] = 1;
    var ho = [];
    for (var j = 0; j < hb.length; j++) if (!om[hb[j].id]) ho.push(hb[j]);
    ho.sort(function (a, b) { return b.ts - a.ts; });
    var gecmis = st.gecmis || [];
    var maxH = L.H - L.DK - y - 6;
    O.sh(x, y, w, maxH, 8);
    O.yr(x, y, w, maxH, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, maxH - 2, alfa(t.pan, 0xf6));
    O.hit(x, y, w, maxH, "yok");
    O.t("Bildirimler", x + 8, y + 7, t.yazi, 0);
    O.btn(x + w - 70, y + 4, 64, 14, "bildirim_okundu", "Tumu okundu", t, { tip: "hayalet", fg: t.vurgu2 });
    var cy = y + 22;
    var alt = y + maxH - 6;
    function baslik(s, ikon, renk) {
        O.i(ikon, x + 12, cy + 5, renk);
        O.t(s, x + 22, cy + 1, t.soluk, 0);
        cy += 13;
    }
    baslik("Posta (" + ok.length + " okunmamis)", "bubble", 0xff8fb4ff);
    if (!ok.length) { O.t("Yeni posta yok.", x + 12, cy, t.soluk, 0); cy += 12; }
    for (var a = 0; a < ok.length && a < 4 && cy + 22 < alt; a++) {
        var m = ok[a];
        O.yr(x + 6, cy, w - 12, 21, t.pan2);
        O.tk(m.kim, x + 10, cy + 2, w - 60, t.yazi, 0);
        O.t(tsKisa(m.ts, true), x + w - 10, cy + 2, t.soluk, 1);
        O.tk(m.konu, x + 10, cy + 11, w - 22, t.soluk, 0);
        O.hov(x + 6, cy, w - 12, 21, 0x18ffffff);
        O.hit(x + 6, cy, w - 12, 21, "posta_ac:" + m.id);
        cy += 23;
    }
    cy += 3;
    if (cy + 30 < alt) {
        baslik("Haberler (" + ho.length + " yeni)", "bookmark", 0xff86efac);
```
