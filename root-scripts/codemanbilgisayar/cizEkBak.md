# codemanbilgisayar.js — cizEkBak() (satır 3560)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ek onizleme overlay
function cizEkBak(O, p, st, L, t) {
    var m = mailBul(benimKutu(p), st.ekbak);
    if (!m || !m.ek) return;
    var ek = m.ek;
    var w = Math.min(320, L.W - 30), h = Math.min(240, L.H - L.TB - L.DK - 12);
    var x = R((L.W - w) / 2), y = R((L.H - h) / 2);
    O.sh(x, y, w, h, 10);
    O.yr(x, y, w, h, t.cizgi);
    O.yr(x + 1, y + 1, w - 2, h - 2, t.pan);
    O.hit(x, y, w, h, "yok");
    O.i(ek.tur === "cizim" ? "image" : "file", x + 12, y + 11, t.vurgu2);
    O.tk(ek.ad, x + 22, y + 7, w - 50, t.yazi, 0);
    O.btn(x + w - 20, y + 4, 16, 14, "ovl_kapat", "", t, { ikon: "close", tip: "hayalet" });
    if (ek.tur === "cizim") {
        var s = Math.max(1, Math.floor(Math.min((w - 16) / CONFIG.tuvalW, (h - 50) / CONFIG.tuvalH)));
        tuvalCiz(O, ek.px, x + R((w - s * CONFIG.tuvalW) / 2), y + 24, s, false);
    } else {
        var sat = sar(ek.icerik, w - 16, 0), per = Math.floor((h - 50) / 10);
        var maxS = Math.max(0, Math.ceil(sat.length / per) - 1), sayfa = Math.min(st.ekbakSayfa || 0, maxS);
        O.yr(x + 4, y + 22, w - 8, h - 46, koyu(t.bg, 0.2));
        for (var i = 0; i < per; i++) { var li = sayfa * per + i; if (li >= sat.length) break; O.t(sat[li], x + 8, y + 26 + i * 10, t.yazi, 0); }
        if (maxS > 0) {
            O.btn(x + 6, y + h - 20, 16, 14, "ekbak_sayfa:-", "", t, { ikon: "move_up", kapali: sayfa <= 0 });
            O.btn(x + 24, y + h - 20, 16, 14, "ekbak_sayfa:+", "", t, { ikon: "move_down", kapali: sayfa >= maxS });
            O.t((sayfa + 1) + "/" + (maxS + 1), x + 46, y + h - 16, t.soluk, 0);
        }
    }
    if (!m.ekKaydedildi && (m.kutu === "gelen" || m.kutu === "arsiv")) O.btn(x + w - 74, y + h - 21, 68, 16, "posta_ekkaydet:" + m.id, "Kaydet", t, { tip: "ana", ikon: "save" });
}
```
