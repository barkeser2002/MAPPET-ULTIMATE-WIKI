# codemanbilgisayar.js — cizModal() (satır 1884)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizModal(O, p, st, L, t) {
    var d = modalTanim(st);
    var w = Math.min(300, L.W - 30);
    var h = 70 + (d.girdi ? 26 : 0) + (d.tur ? 22 : 0);
    var x = R((L.W - w) / 2), y = R((L.H - h) / 2) - 10;
    O.sh(x, y, w, h, 10);
    O.yr(x, y, w, h, d.tehlike ? koyu(t.kotu, 0.2) : t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, t.pan);
    O.r(x + 1, y + 1, w - 2, 2, d.tehlike ? t.kotu : t.vurgu);
    O.hit(x, y, w, h, "yok");
    O.i(d.tehlike ? "exclamation" : "help", x + 14, y + 14, d.tehlike ? t.kotu : t.vurgu2);
    O.t(d.baslik, x + 26, y + 10, t.yazi, 0);
    O.tk(d.aciklama, x + 10, y + 26, w - 20, t.soluk, 0);
    var hedef = modalHedef(p, st);
    if (hedef) O.tk(hedef, x + 10, y + 38, w - 20, t.vurgu2, 0);
    var cy = y + 50;
    if (d.tur) {
        var turler = [["klasor", "Klasor", "folder"], ["txt", "Metin", "file"], ["belge", "Belge", "file"]];
        var tw = R((w - 20 - 8) / 3);
        for (var i = 0; i < turler.length; i++)
            O.btn(x + 10 + i * (tw + 4), cy, tw, 16, "modal_tur:" + turler[i][0], turler[i][1], t,
                { ikon: turler[i][2], aktif: (st.modal.tur2 || "txt") === turler[i][0] });
        cy += 22;
    }
    if (d.girdi) {
        O.alan(x + 10, cy, w - 20, 18, t, "", true);
        O.tb("tb_modal", x + 12, cy + 1, w - 24, 16);
        cy += 26;
    }
    O.btn(x + w - 170, y + h - 24, 76, 17, "modal_iptal", "Vazgec", t, {});
    O.btn(x + w - 88, y + h - 24, 78, 17, "modal_ok", d.onay, t, { tip: d.tehlike ? "tehlike" : "ana" });
}
```
