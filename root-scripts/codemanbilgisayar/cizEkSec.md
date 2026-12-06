# codemanbilgisayar.js — cizEkSec() (satır 2316)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizEkSec-2.md)

```javascript
// ek secici overlay
function cizEkSec(O, p, st, L, t) {
    var w = Math.min(280, L.W - 30), h = Math.min(210, L.H - L.TB - L.DK - 16);
    var x = R((L.W - w) / 2), y = R((L.H - h) / 2);
    O.sh(x, y, w, h, 10);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, t.pan);
    O.hit(x, y, w, h, "yok");
    O.i("file", x + 12, y + 11, t.vurgu2);
    O.t("Dosya ekle", x + 22, y + 7, t.yazi, 0);
    O.btn(x + w - 20, y + 4, 16, 14, "ovl_kapat", "", t, { ikon: "close", tip: "hayalet" });
    var liste = [];
    var arr = dosyalarAl(p), i;
    for (i = 0; i < arr.length; i++) if (arr[i].tur === "txt" || arr[i].tur === "belge") liste.push({ id: arr[i].id, ad: arr[i].ad, tur: arr[i].tur, ek: boyutStr(dosyaBoyut(arr[i])) });
    var gal = galeriAl(p);
    for (i = 0; i < gal.length; i++) liste.push({ id: "g:" + gal[i].id, ad: gal[i].ad, tur: "cizim", ek: "cizim", px: gal[i].px });
    var S = 18, ly = y + 22, per = Math.max(1, Math.floor((h - 44) / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.eksayfa || 0, maxS);
    if (!liste.length) O.t("Eklenebilir dosya yok.", x + w / 2, ly + 20, t.soluk, 0.5);
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= liste.length) break;
        var e = liste[idx], yy = ly + j * S;
        var sec = st.yaz && st.yaz.ekId === e.id;
        if (sec) O.yr(x + 4, yy, w - 8, S - 1, alfa(t.vurgu, 0x50));
        if (e.tur === "cizim") miniCiz(O, e.px, x + 8, yy + 2, 22, 14);
        else O.i("file", x + 18, yy + 9, dosyaTurRenk(e.tur));
        O.tk(e.ad, x + 34, yy + 5, w - 90, t.yazi, 0);
        O.t(e.ek, x + w - 10, yy + 5, t.soluk, 1);
        O.hov(x + 4, yy, w - 8, S - 1, 0x18ffffff);
        O.hit(x + 4, yy, w - 8, S - 1, "posta_eksec:" + e.id);
    }
```
